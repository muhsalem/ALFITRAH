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

/** true iff we have a cache AND the experiment key is not currently active/in-window. */
function isExperimentDisabled(experiment: string): boolean {
  if (!activeCache) return false; // unknown → allow (fail-open on cold start)
  return !activeCache.has(experiment);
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

function pickWeighted(variants: string[], weights: number[]): string {
  const ws =
    weights.length === variants.length && weights.some((w) => w > 0)
      ? weights
      : variants.map(() => 1);
  const total = ws.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < variants.length; i++) {
    r -= ws[i];
    if (r <= 0) return variants[i];
  }
  return variants[variants.length - 1];
}

export function getVariant(experiment: string): AbVariant {
  const s = safeStorage();
  const key = VARIANT_KEY_PREFIX + experiment;
  if (s) {
    const stored = s.getItem(key);
    if (stored === "A" || stored === "B") return stored;
  }
  const cfg = activeCache?.get(experiment);
  const variants = cfg?.variants ?? ["A", "B"];
  const weights = cfg?.weights ?? [];
  const picked = pickWeighted(variants, weights);
  const v: AbVariant = picked === "B" ? "B" : "A";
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

/** Detect device class from UA. Server-safe fallback = "unknown". */
function detectDevice(): "mobile" | "tablet" | "desktop" | "unknown" {
  try {
    if (typeof navigator === "undefined") return "unknown";
    const ua = navigator.userAgent || "";
    if (/iPad|Tablet|PlayBook|Silk/i.test(ua)) return "tablet";
    if (/Mobi|Android|iPhone|iPod|Opera Mini|IEMobile/i.test(ua)) return "mobile";
    return "desktop";
  } catch {
    return "unknown";
  }
}

/** Best-effort channel from utm_source / referrer. Persisted to sessionStorage. */
function detectChannel(): string {
  try {
    if (typeof window === "undefined") return "direct";
    const KEY = "ab_channel_v1";
    const cached = window.sessionStorage?.getItem(KEY);
    if (cached) return cached;
    const params = new URLSearchParams(window.location.search);
    const utm = params.get("utm_source") || params.get("ref");
    let channel = "direct";
    if (utm) channel = utm.toLowerCase().slice(0, 40);
    else if (document.referrer) {
      try {
        const host = new URL(document.referrer).hostname.replace(/^www\./, "");
        if (host && host !== window.location.hostname) channel = host.slice(0, 40);
      } catch {}
    }
    try { window.sessionStorage?.setItem(KEY, channel); } catch {}
    return channel;
  } catch {
    return "direct";
  }
}

/** IANA timezone as a proxy for country/region (privacy-safe, no IP lookup). */
function detectTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "unknown";
  } catch {
    return "unknown";
  }
}

/** UI language from <html lang> or navigator. */
function detectLang(): string {
  try {
    if (typeof document !== "undefined") {
      const l = document.documentElement.getAttribute("lang");
      if (l) return l.toLowerCase().slice(0, 8);
    }
    if (typeof navigator !== "undefined") {
      return (navigator.language || "").toLowerCase().slice(0, 8) || "unknown";
    }
  } catch {}
  return "unknown";
}

function buildDefaultMeta(): Record<string, string> {
  return {
    device: detectDevice(),
    channel: detectChannel(),
    tz: detectTimezone(),
    lang: detectLang(),
  };
}

function admitsTracking(experiment: string): boolean {
  if (!hasConsent()) return false;
  void primeActiveExperiments();
  return !isExperimentDisabled(experiment);
}

export function trackAb(
  experiment: string,
  variant: AbVariant,
  event: string,
  meta?: Record<string, unknown>,
) {
  // Consent gate: skip all network tracking unless the user opted in.
  if (!admitsTracking(experiment)) return;
  try {
    const enriched = { ...buildDefaultMeta(), ...(meta ?? {}) };
    void logAbEvent({
      data: {
        visitorId: getVisitorId(),
        experiment,
        variant,
        event: event as never,
        meta: enriched,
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
  if (!admitsTracking(experiment)) return;
  const key = IMPRESSION_ONCE_PREFIX + experiment + ":" + event;
  if (s) {
    if (s.getItem(key)) return;
    try {
      s.setItem(key, "1");
    } catch {}
  }
  trackAb(experiment, variant, event, meta);
}
