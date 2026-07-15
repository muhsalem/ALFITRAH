// Lightweight consent gate for optional analytics (A/B tracking).
// Values: "granted" | "denied" | null (undecided).

export const CONSENT_KEY = "ab_consent_v1";
export type ConsentValue = "granted" | "denied";

function safeStorage(): Storage | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function getConsent(): ConsentValue | null {
  const s = safeStorage();
  if (!s) return null;
  const v = s.getItem(CONSENT_KEY);
  return v === "granted" || v === "denied" ? v : null;
}

export function setConsent(v: ConsentValue) {
  const s = safeStorage();
  if (s) {
    try {
      s.setItem(CONSENT_KEY, v);
    } catch {}
  }
  try {
    window.dispatchEvent(new CustomEvent("ab-consent-change", { detail: v }));
  } catch {}
}

export function clearConsent() {
  const s = safeStorage();
  if (s) {
    try {
      s.removeItem(CONSENT_KEY);
    } catch {}
  }
  try {
    window.dispatchEvent(new CustomEvent("ab-consent-change", { detail: null }));
  } catch {}
}

export function hasConsent(): boolean {
  return getConsent() === "granted";
}
