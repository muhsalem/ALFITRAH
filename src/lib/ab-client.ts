import { logAbEvent } from "./ab.functions";
import { getActiveExperiments, type ActiveExperiment } from "./experiments.functions";
import { hasConsent } from "./consent";


const VISITOR_KEY = "ab_visitor_id_v1";
const VARIANT_KEY_PREFIX = "ab_variant_v1:";
const IMPRESSION_ONCE_PREFIX = "ab_impressed_v1:";

export const FIRST_IMPRESSION_EXPERIMENT = "first_impression_v1";
export type AbVariant = "A" | "B";

// In-memory cache of active experiments; populated fire-and-forget.
// Until primed we don't know status → default to allowing tracking so we
// never silently drop events on cold start.
let activeCache: Map<string, ActiveExperiment> | null = null;
let activePromise: Promise<void> | null = null;

export function primeActiveExperiments(): Promise<void> {
  if (activePromise) return activePromise;
  activePromise = getActiveExperiments()
    .then((rows) => {
      activeCache = new Map(rows.map((r) => [r.key, r]));
    })
    .catch(() => {
      activeCache = new Map();
    });
  return activePromise;
}

/** true if we know the experiment is registered AND currently disabled/out-of-window. */
function isExperimentDisabled(experiment: string): boolean {
  if (!activeCache) return false; // unknown → allow
  // Only enforce for keys we've ever seen active; unknown keys are treated as
  // ad-hoc (allowed) so removing a row from the DB doesn't kill legacy events.
  // Managed experiments must be re-added to the DB to gate them.
  return activeCache.size > 0 && !activeCache.has(experiment) && experiment === FIRST_IMPRESSION_EXPERIMENT
    ? true
    : false;
}

function safeStorage(): Storage | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

function makeId(): string {
  try {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
      return crypto.randomUUID();
    }
  } catch {}
  return `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

export function getVisitorId(): string {
  const s = safeStorage();
  if (!s) return "anon";
  let id = s.getItem(VISITOR_KEY);
  if (!id) {
    id = makeId();
    try {
      s.setItem(VISITOR_KEY, id);
    } catch {}
  }
  return id;
}

export function getVariant(experiment: string): AbVariant {
  const s = safeStorage();
  const key = VARIANT_KEY_PREFIX + experiment;
  if (s) {
    const stored = s.getItem(key);
    if (stored === "A" || stored === "B") return stored;
  }
  const v: AbVariant = Math.random() < 0.5 ? "A" : "B";
  if (s) {
    try {
      s.setItem(key, v);
    } catch {}
  }
  // Log the assignment once (fire-and-forget)
  void trackAb(experiment, v, "assigned");
  return v;
}

export function getStoredVariant(experiment: string): AbVariant | null {
  const s = safeStorage();
  if (!s) return null;
  const v = s.getItem(VARIANT_KEY_PREFIX + experiment);
  return v === "A" || v === "B" ? v : null;
}

export function trackAb(
  experiment: string,
  variant: AbVariant,
  event: string,
  meta?: Record<string, unknown>,
) {
  // Consent gate: skip all network tracking unless the user opted in.
  if (!hasConsent()) return;
  try {

    void logAbEvent({
      data: {
        visitorId: getVisitorId(),
        experiment,
        variant,
        event: event as never,
        meta,
      },
    }).catch(() => {});
  } catch {
    // never break UX
  }
}

/** Fire an event only once per browser per (experiment, event). */
export function trackAbOnce(
  experiment: string,
  variant: AbVariant,
  event: string,
  meta?: Record<string, unknown>,
) {
  const s = safeStorage();
  const key = IMPRESSION_ONCE_PREFIX + experiment + ":" + event;
  if (s) {
    if (s.getItem(key)) return;
    try {
      s.setItem(key, "1");
    } catch {}
  }
  trackAb(experiment, variant, event, meta);
}
