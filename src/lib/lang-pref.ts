// Persist the visitor's language choice in both localStorage and a cookie so
// the preference survives reloads (cookie also reaches the server on SSR).

export const LANG_COOKIE = "bayyinah_lang";
export const LANG_STORAGE_KEY = "bayyinah-lang";

const ONE_YEAR = 60 * 60 * 24 * 365;

/** RTL languages supported by the site. */
export const RTL_LANGS = new Set(["ar", "ur", "fa"]);

export function isRtlLang(code: string): boolean {
  return RTL_LANGS.has(code);
}

/** Path of a language landing page. */
export function langPath(code: string): string {
  if (code === "ar") return "/";
  return `/${code}`;
}

export function setLangPref(code: string): void {
  if (typeof window === "undefined" || !code) return;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, code);
  } catch {}
  try {
    document.cookie = `${LANG_COOKIE}=${encodeURIComponent(code)}; path=/; max-age=${ONE_YEAR}; SameSite=Lax`;
  } catch {}
}

export function getLangPref(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored) return stored;
  } catch {}
  try {
    const match = document.cookie.match(
      new RegExp(`(?:^|; )${LANG_COOKIE}=([^;]*)`),
    );
    if (match) return decodeURIComponent(match[1]);
  } catch {}
  return null;
}

/**
 * Apply document-level language + direction. Keeps headings, margins and
 * alignment correct for RTL languages (ar, ur, fa) on every page.
 */
export function applyDocumentLang(code: string): void {
  if (typeof document === "undefined" || !code) return;
  const dir = isRtlLang(code) ? "rtl" : "ltr";
  document.documentElement.setAttribute("lang", code);
  document.documentElement.setAttribute("dir", dir);
}

/**
 * Languages the site puts first. Every other edition is an unreviewed draft,
 * so menus keep it reachable but folded away under a "drafts" group.
 */
export const FOCUS_LANGS: readonly string[] = ["ar", "en", "fr", "es", "id", "ur", "pt", "de", "ru", "tr", "hi", "zh"];

export function isFocusLang(code: string): boolean {
  return FOCUS_LANGS.includes(code);
}

/** Splits a language list into focus languages (in focus order) and drafts. */
export function splitByFocus<T>(items: readonly T[], codeOf: (item: T) => string): { focus: T[]; drafts: T[] } {
  const focus = FOCUS_LANGS.flatMap((code) => items.filter((i) => codeOf(i) === code));
  const drafts = items.filter((i) => !isFocusLang(codeOf(i)));
  return { focus, drafts };
}
