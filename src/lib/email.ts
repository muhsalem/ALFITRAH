// Shared email validation helpers for live client-side checks.
// Server also re-validates via Zod.

export type EmailCheck =
  | { ok: true; email: string }
  | { ok: false; code: "empty" | "no_at" | "no_domain" | "no_tld" | "spaces" | "too_long" | "invalid" };

// RFC-lite: local@domain.tld, no spaces, at most one '@', dot in domain.
const RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(raw: string): EmailCheck {
  const s = (raw ?? "").trim();
  if (!s) return { ok: false, code: "empty" };
  if (/\s/.test(s)) return { ok: false, code: "spaces" };
  if (s.length > 254) return { ok: false, code: "too_long" };
  const at = s.indexOf("@");
  if (at < 0) return { ok: false, code: "no_at" };
  const [local, domain] = [s.slice(0, at), s.slice(at + 1)];
  if (!local || !domain) return { ok: false, code: "no_domain" };
  if (!domain.includes(".")) return { ok: false, code: "no_tld" };
  if (!RE.test(s)) return { ok: false, code: "invalid" };
  return { ok: true, email: s.toLowerCase() };
}

export function emailErrorMessage(code: Exclude<EmailCheck, { ok: true }>["code"], lang: "ar" | "en"): string {
  const ar: Record<string, string> = {
    empty: "أدخل بريدك الإلكتروني.",
    no_at: "الصيغة غير مكتملة — يجب أن يحتوي على الرمز @.",
    no_domain: "أضف اسم النطاق بعد @ (مثال: example.com).",
    no_tld: "أضف امتداد النطاق (مثال: .com أو .org).",
    spaces: "لا تُستخدم مسافات داخل البريد.",
    too_long: "البريد طويل جدًا (الحد الأقصى 254 حرفًا).",
    invalid: "صيغة البريد غير صالحة. مثال: you@example.com.",
  };
  const en: Record<string, string> = {
    empty: "Enter your email address.",
    no_at: "Format is incomplete — it must contain '@'.",
    no_domain: "Add the domain after '@' (e.g. example.com).",
    no_tld: "Add the top-level domain (e.g. .com or .org).",
    spaces: "Emails cannot contain spaces.",
    too_long: "Email is too long (max 254 characters).",
    invalid: "Invalid email format. Example: you@example.com.",
  };
  return (lang === "ar" ? ar : en)[code] ?? (lang === "ar" ? ar.invalid : en.invalid);
}

export function emailHint(lang: "ar" | "en" | string): string {
  const isAr = (lang || "").slice(0, 2).toLowerCase() === "ar";
  return isAr
    ? "استخدم الصيغة الكاملة، مثال: you@example.com"
    : "Use the full format, e.g. you@example.com";
}
