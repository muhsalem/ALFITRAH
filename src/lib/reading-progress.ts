// Lightweight per-track reading progress (localStorage only — no account needed).
// Used by «القرآن لأوّل مرّة» و«قصص من اهتدى» to remember the order the visitor
// completed and to suggest the next step.

export type ProgressTrack = "quran-first-time" | "stories";

const KEY = "bayyinah-reading-progress";
const EVENT = "bayyinah-progress-changed";

type Store = Partial<Record<ProgressTrack, string[]>>;

function readStore(): Store {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as Store) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeStore(store: Store) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    /* storage may be unavailable (private mode) */
  }
  window.dispatchEvent(new CustomEvent(EVENT));
}

/** Completed step ids, in the order they were completed. */
export function getProgress(track: ProgressTrack): string[] {
  const list = readStore()[track];
  return Array.isArray(list) ? list : [];
}

export function isStepDone(track: ProgressTrack, id: string): boolean {
  return getProgress(track).includes(id);
}

export function toggleStep(track: ProgressTrack, id: string): string[] {
  const store = readStore();
  const current = Array.isArray(store[track]) ? store[track]! : [];
  const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
  store[track] = next;
  writeStore(store);
  return next;
}

export function resetTrack(track: ProgressTrack) {
  const store = readStore();
  delete store[track];
  writeStore(store);
}

export function onProgressChange(cb: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}
