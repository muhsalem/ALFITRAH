// Registry for the human-translation workbench: which pages can be translated,
// into which languages, and how a per-translation trust badge is stored.
//
// The CMS table has no dedicated trust columns, so the badge is serialised as a
// single HTML comment on the first line of the entry body. Readers strip it.

import type { Certainty } from "./content-trust";
import { WORLD_DAWAH_LOCALES } from "./world-dawah-translations";
import { OUTREACH_DAWAH_LOCALES } from "./outreach-dawah-translations";
import type { HumanScholarlyReview } from "./guidance-review";

export type TranslatablePage = {
  /** CMS slug (a-z0-9-). */
  slug: string;
  /** Live route the translation belongs to. */
  path: string;
  titleAr: string;
  titleEn: string;
};

export const TRANSLATABLE_PAGES: TranslatablePage[] = [
  { slug: "about", path: "/about", titleAr: "من نحن", titleEn: "About us" },
  { slug: "faq-non-muslims", path: "/faq-non-muslims", titleAr: "أسئلة غير المسلمين", titleEn: "FAQ for non-Muslims" },
  { slug: "prayer", path: "/prayer", titleAr: "الصلاة", titleEn: "Prayer" },
  { slug: "return-to-allah", path: "/return-to-allah", titleAr: "العودة إلى الله", titleEn: "Return to Allah" },
  { slug: "paths", path: "/paths", titleAr: "المسارات", titleEn: "Journey paths" },
  { slug: "companions", path: "/companions", titleAr: "المرافقون", titleEn: "Companions" },
  { slug: "quran-first-time", path: "/quran-first-time", titleAr: "القرآن لأوّل مرّة", titleEn: "Quran for the first time" },
  { slug: "tell-family", path: "/tell-family", titleAr: "كيف أخبر أهلي", titleEn: "Telling your family" },
  { slug: "objections", path: "/objections", titleAr: "الشبهات والردود", titleEn: "Objections & answers" },
  { slug: "patience", path: "/patience", titleAr: "الصبر عند الابتلاء", titleEn: "Patience through hardship" },
  { slug: "fasting", path: "/fasting", titleAr: "الصيام ورمضان", titleEn: "Fasting and Ramadan" },
  { slug: "battles", path: "/battles", titleAr: "الغزوات في سياق السيرة", titleEn: "Battles in the Seerah" },
  { slug: "ghurba", path: "/ghurba", titleAr: "الغُربة والثبات", titleEn: "Feeling a stranger" },
];

/** Active editorial locales; legacy az URLs resolve to the Arabic edition. */
export const TRANSLATION_LOCALES: { id: string; label: string; dir: "rtl" | "ltr" }[] = [
  { id: "ar", label: "العربية", dir: "rtl" },
  { id: "en", label: "English", dir: "ltr" },
  { id: "fr", label: "Français", dir: "ltr" },
  { id: "es", label: "Español", dir: "ltr" },
  { id: "pt", label: "Português", dir: "ltr" },
  { id: "de", label: "Deutsch", dir: "ltr" },
  { id: "ru", label: "Русский", dir: "ltr" },
  { id: "tr", label: "Türkçe", dir: "ltr" },
  { id: "id", label: "Bahasa Indonesia", dir: "ltr" },
  { id: "hi", label: "हिन्दी", dir: "ltr" },
  { id: "ur", label: "اردو", dir: "rtl" },
  { id: "zh", label: "中文", dir: "ltr" },
  ...WORLD_DAWAH_LOCALES,
  ...OUTREACH_DAWAH_LOCALES,
];

export type TranslationTrust = {
  translator: string;
  reviewer: string;
  reviewedAt: string; // YYYY-MM or YYYY-MM-DD
  certainty: Certainty;
  sources: number;
  review?: HumanScholarlyReview;
};

export const EMPTY_TRUST: TranslationTrust = {
  translator: "",
  reviewer: "",
  reviewedAt: "",
  certainty: "informational",
  sources: 0,
};

const MARKER = /^<!--\s*trust:(.*?)-->\s*\n?/;

/** Prepend the trust badge to a translated body. */
export function encodeTrust(trust: TranslationTrust, body: string): string {
  return `<!--trust:${JSON.stringify(trust)}-->\n${body}`;
}

/** Split a stored body into its trust badge (if any) and clean text. */
export function decodeTrust(body: string): { trust: TranslationTrust | null; text: string } {
  const m = body.match(MARKER);
  if (!m) return { trust: null, text: body };
  try {
    const raw = m[1];
    if (!raw) return { trust: null, text: body.slice(m[0].length) };
    const parsed = JSON.parse(raw) as TranslationTrust;
    return { trust: { ...EMPTY_TRUST, ...parsed }, text: body.slice(m[0].length) };
  } catch {
    return { trust: null, text: body.slice(m[0].length) };
  }
}
