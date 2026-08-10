// Locally saved favourite verses (localStorage only — no account needed).

export type FavoriteVerse = {
  id: string; // stable key, e.g. "quran:1"
  arabic: string;
  translation?: string;
  refAr: string; // "سورة الفاتحة"
  refEn?: string; // "Al-Fātiḥa · 1"
  url?: string; // external link (quran.com)
  savedAt: number;
};

const KEY = "bayyinah-favorite-verses";

export function getFavorites(): FavoriteVerse[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const list = raw ? (JSON.parse(raw) as FavoriteVerse[]) : [];
    return Array.isArray(list) ? list.sort((a, b) => b.savedAt - a.savedAt) : [];
  } catch {
    return [];
  }
}

function write(list: FavoriteVerse[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* storage may be unavailable (private mode) */
  }
  window.dispatchEvent(new CustomEvent("favorites-changed"));
}

export function isFavorite(id: string): boolean {
  return getFavorites().some((f) => f.id === id);
}

export function addFavorite(v: Omit<FavoriteVerse, "savedAt">) {
  const list = getFavorites().filter((f) => f.id !== v.id);
  write([{ ...v, savedAt: Date.now() }, ...list]);
}

export function removeFavorite(id: string) {
  write(getFavorites().filter((f) => f.id !== id));
}

export function toggleFavorite(v: Omit<FavoriteVerse, "savedAt">): boolean {
  if (isFavorite(v.id)) {
    removeFavorite(v.id);
    return false;
  }
  addFavorite(v);
  return true;
}

export function clearFavorites() {
  write([]);
}

export function subscribeFavorites(cb: () => void): () => void {
  const handler = () => cb();
  window.addEventListener("favorites-changed", handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener("favorites-changed", handler);
    window.removeEventListener("storage", handler);
  };
}
