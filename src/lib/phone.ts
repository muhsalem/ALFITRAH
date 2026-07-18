// Shared E.164 phone helpers for client-side validation.
// Server also re-validates via Zod (see donation.functions.ts).

export type PhoneCheck =
  | { ok: true; e164: string }
  | { ok: false; code: "empty" | "chars" | "no_plus" | "too_short" | "too_long" | "leading_zero" | "invalid" };

/** Strip spaces, dashes, parentheses. Keep leading `+` and digits. */
export function normalizePhone(raw: string): string {
  const s = (raw ?? "").trim().replace(/[\s\-().]/g, "");
  return s;
}

/** Validate and return canonical E.164 form (+CCXXXXXXXX). */
export function toE164(raw: string): PhoneCheck {
  const s = normalizePhone(raw);
  if (!s) return { ok: false, code: "empty" };
  if (/[^\d+]/.test(s)) return { ok: false, code: "chars" };

  const withPlus = s.startsWith("+") ? s : `+${s}`;
  if (!withPlus.startsWith("+")) return { ok: false, code: "no_plus" };

  const digits = withPlus.slice(1);
  if (!/^\d+$/.test(digits)) return { ok: false, code: "chars" };
  if (digits.startsWith("0")) return { ok: false, code: "leading_zero" };
  if (digits.length < 8) return { ok: false, code: "too_short" };
  if (digits.length > 15) return { ok: false, code: "too_long" };
  if (!/^[1-9]\d{6,14}$/.test(digits)) return { ok: false, code: "invalid" };

  return { ok: true, e164: withPlus };
}

/** Localized error message for a PhoneCheck failure code. */
export function phoneErrorMessage(code: Exclude<PhoneCheck, { ok: true }>["code"], lang: "ar" | "en"): string {
  const ar: Record<string, string> = {
    empty: "أدخل رقم الهاتف.",
    chars: "استخدم أرقامًا فقط مع رمز الدولة (+).",
    no_plus: "ابدأ الرقم برمز الدولة، مثال: ‎+9665XXXXXXXX‎.",
    too_short: "الرقم قصير جدًا — تأكّد من رمز الدولة والرقم كاملًا.",
    too_long: "الرقم أطول من المسموح (بحد أقصى 15 رقمًا بعد رمز الدولة).",
    leading_zero: "احذف الصفر بعد رمز الدولة (مثال: ‎+201234567890 وليس ‎+2001234567890).",
    invalid: "صيغة الرقم غير صالحة. استخدم صيغة دولية مثل ‎+201234567890.",
  };
  const en: Record<string, string> = {
    empty: "Enter your phone number.",
    chars: "Use digits only, with your country code (+).",
    no_plus: "Start with your country code, e.g. +15555550123.",
    too_short: "That number is too short — include the country code and full number.",
    too_long: "That number is too long (max 15 digits after the country code).",
    leading_zero: "Remove the leading 0 after the country code (e.g. +201234567890, not +2001234567890).",
    invalid: "Invalid phone format. Use international format like +15555550123.",
  };
  return (lang === "ar" ? ar : en)[code] ?? (lang === "ar" ? ar.invalid : en.invalid);
}

/** Return a realistic E.164 example number for the given UI language. */
export function phoneExample(lang: string): string {
  const l = (lang || "").slice(0, 2).toLowerCase();
  const map: Record<string, string> = {
    ar: "+9665XXXXXXXX",
    en: "+15555550123",
    fr: "+33612345678",
    es: "+34612345678",
    pt: "+5511998765432",
    de: "+491512345678",
    ru: "+79161234567",
    tr: "+905321234567",
    id: "+628123456789",
    ms: "+60123456789",
    ur: "+923001234567",
    hi: "+919812345678",
    zh: "+8613812345678",
    ja: "+819012345678",
    ko: "+821012345678",
    sw: "+254712345678",
  };
  return map[l] ?? "+15555550123";
}

/** Short inline hint shown next to a phone input to teach E.164 format. */
export function phoneHint(lang: "ar" | "en" | string): string {
  const ex = phoneExample(lang);
  const isAr = (lang || "").slice(0, 2).toLowerCase() === "ar";
  return isAr
    ? `الصيغة الدولية (E.164): ابدأ بـ + ثم رمز الدولة ثم الرقم. مثال: ‎${ex}‎`
    : `International format (E.164): start with + then country code and number. Example: ${ex}`;
}
