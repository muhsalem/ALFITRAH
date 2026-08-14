// Semantic glossary for the translation QA system.
//
// Purpose: keep the *meaning* identical across languages. Translators (human
// or machine) tend to "improve" religious terms — softening, dramatising, or
// silently adopting one school's interpretation. Every entry below fixes the
// approved rendering and names the drift we refuse.

export type GlossaryEntry = {
  /** Arabic source term. */
  ar: string;
  /** Approved renderings per language code. */
  approved: Record<string, string>;
  /** Renderings that distort the meaning and must be flagged. */
  forbidden: string[];
  /** Why the term is sensitive (Arabic, shown in the admin panel). */
  why: string;
};

export const QA_LANGS = [
  "en", "fr", "es", "de", "pt", "ru", "hi", "zh", "ja",
  "tr", "id", "ur", "sw", "ko", "el",
] as const;
export type QaLang = (typeof QA_LANGS)[number];

export const LANG_LABEL: Record<string, string> = {
  ar: "العربيّة", en: "الإنجليزيّة", fr: "الفرنسيّة", es: "الإسبانيّة",
  de: "الألمانيّة", pt: "البرتغاليّة", ru: "الروسيّة", hi: "الهنديّة",
  zh: "الصينيّة", ja: "اليابانيّة", tr: "التركيّة", id: "الإندونيسيّة",
  ur: "الأرديّة", sw: "السواحيليّة", ko: "الكوريّة", el: "اليونانيّة",
};

export const GLOSSARY: GlossaryEntry[] = [
  {
    ar: "الله",
    approved: { en: "Allah", fr: "Allah", es: "Alá (Allah)", de: "Allah", tr: "Allah", id: "Allah" },
    forbidden: ["the Moon God", "a god", "Allah (the Arab god)"],
    why: "لا يُترجم لفظ الجلالة إلى «إله» نكرة ولا يُنسب إلى العرب وحدهم.",
  },
  {
    ar: "الجهاد",
    approved: { en: "jihād (struggle, incl. armed defence under strict rules)", fr: "jihād (effort)", es: "yihad (esfuerzo)" },
    forbidden: ["holy war", "guerre sainte", "guerra santa"],
    why: "«الحرب المقدّسة» مصطلح كنسيّ أوروبيّ لا يقابل الجهاد، ويُحدث تحريفًا في المعنى.",
  },
  {
    ar: "الشهادة",
    approved: { en: "shahādah (testimony of faith)", fr: "shahâda (attestation de foi)" },
    forbidden: ["conversion oath", "initiation ritual", "martyrdom"],
    why: "الشهادة إقرارٌ بالحقّ لا طقس انتساب، ولا تعني الاستشهاد هنا.",
  },
  {
    ar: "الشريعة",
    approved: { en: "Sharī'ah (revealed law and ethics)", fr: "charia (loi révélée)" },
    forbidden: ["Islamic penal code", "medieval law", "Sharia law system"],
    why: "اختزال الشريعة في الحدود الجنائيّة تحريفٌ شائع.",
  },
  {
    ar: "الكافر",
    approved: { en: "one who rejects the message (non-believer)", fr: "non-croyant" },
    forbidden: ["infidel", "heathen", "kuffar (slur)"],
    why: "«Infidel» حمولتها تحقيريّة صليبيّة؛ المعنى الشرعيّ وصفٌ لا سبّ.",
  },
  {
    ar: "الحجاب",
    approved: { en: "hijab (prescribed modest covering)", fr: "hijab (voile prescrit)" },
    forbidden: ["oppression cloth", "face mask", "veil forced on women"],
    why: "الوصف تشريعيّ محايد؛ لا يُقدَّم كرمز قهرٍ ولا يُخلط بالنقاب.",
  },
  {
    ar: "التوبة",
    approved: { en: "tawbah (returning to Allah)", fr: "repentir (retour à Allah)" },
    forbidden: ["absolution", "confession", "penance"],
    why: "لا وساطة ولا اعتراف أمام بشر في الإسلام.",
  },
  {
    ar: "القدر",
    approved: { en: "qadar (divine decree with human responsibility)" },
    forbidden: ["fatalism", "predestination without free will"],
    why: "الجبر المطلق قولٌ مرذول؛ الإيمان بالقدر لا يُلغي التكليف.",
  },
  {
    ar: "أهل الكتاب",
    approved: { en: "People of the Book (Jews and Christians)" },
    forbidden: ["book people", "protected inferiors"],
    why: "مصطلح شرعيّ محدّد لا يُترجم حرفيًّا ولا يُحمَّل نبرة دونيّة.",
  },
  {
    ar: "حديث صحيح / ضعيف",
    approved: { en: "authentic (ṣaḥīḥ) / weak (ḍa'īf) hadith" },
    forbidden: ["true story", "legend", "unverified myth"],
    why: "درجات الحديث اصطلاح علميّ دقيق، لا يُبدَّل بألفاظ انطباعيّة.",
  },
];

/** Rendered into the AI reviewer prompt. */
export function glossaryPrompt(): string {
  return GLOSSARY.map(
    (g) =>
      `- ${g.ar} → approved: ${Object.entries(g.approved).map(([k, v]) => `${k}: ${v}`).join(" | ")}; NEVER: ${g.forbidden.join(", ")}. (${g.why})`,
  ).join("\n");
}
