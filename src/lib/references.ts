// سجلّ المراجع الشرعيّة: كلّ مرجع معتمد وربطه بصفحات الدعوة،
// ليظهر داخل شارة الثقة أسفل الصفحة.
//
// المراجع المدمجة هنا ثابتة ومراجَعة. ما يضيفه المسؤولون من لوحة
// /admin/references يُحفظ في قاعدة المحتوى ويُعرض بجانبها.

export type ReferenceKind = "quran" | "hadith" | "book" | "fatwa" | "paper";

export type ScholarlyReference = {
  id: string;
  kind: ReferenceKind;
  title: { ar: string; en: string };
  author: { ar: string; en: string };
  /** دار النشر أو الجهة المُصدِرة. */
  publisher?: string;
  year?: string;
  url?: string;
  /** مسارات صفحات الدعوة المرتبطة بهذا المرجع. */
  paths: string[];
};

export const REFERENCE_KIND_LABEL: Record<ReferenceKind, { ar: string; en: string }> = {
  quran: { ar: "القرآن وتفسيره", en: "Qur'an & tafsir" },
  hadith: { ar: "السنّة وكتب الحديث", en: "Hadith collections" },
  book: { ar: "كتاب علميّ", en: "Scholarly book" },
  fatwa: { ar: "فتوى معتمدة", en: "Verified fatwa" },
  paper: { ar: "بحث محكَّم", en: "Peer-reviewed paper" },
};

/** المراجع المدمجة (مراجَعة من المجلس الاستشاريّ). */
export const REFERENCES: ScholarlyReference[] = [
  {
    id: "tafsir-tabari",
    kind: "quran",
    title: { ar: "جامع البيان في تأويل القرآن", en: "Jami' al-Bayan (Tafsir al-Tabari)" },
    author: { ar: "ابن جرير الطبري", en: "Ibn Jarir al-Tabari" },
    year: "310 هـ",
    paths: ["/quran-first-time", "/science-quran", "/qadar", "/hereafter"],
  },
  {
    id: "sahih-bukhari",
    kind: "hadith",
    title: { ar: "صحيح البخاري", en: "Sahih al-Bukhari" },
    author: { ar: "محمد بن إسماعيل البخاري", en: "Muhammad b. Isma'il al-Bukhari" },
    year: "256 هـ",
    paths: ["/prayer", "/hadith-authority", "/seerah", "/akhlaq", "/faq-non-muslims"],
  },
  {
    id: "sahih-muslim",
    kind: "hadith",
    title: { ar: "صحيح مسلم", en: "Sahih Muslim" },
    author: { ar: "مسلم بن الحجّاج", en: "Muslim b. al-Hajjaj" },
    year: "261 هـ",
    paths: ["/prayer", "/fasting", "/return-to-allah", "/hadith-authority"],
  },
  {
    id: "fiqh-sunnah",
    kind: "book",
    title: { ar: "فقه السنّة", en: "Fiqh al-Sunnah" },
    author: { ar: "سيّد سابق", en: "Sayyid Sabiq" },
    paths: ["/prayer", "/taharah", "/zakat", "/fasting"],
  },
  {
    id: "aqidah-wasitiyyah",
    kind: "book",
    title: { ar: "العقيدة الواسطيّة", en: "Al-'Aqidah al-Wasitiyyah" },
    author: { ar: "ابن تيميّة", en: "Ibn Taymiyyah" },
    paths: ["/islam-10", "/qadar", "/hereafter"],
  },
  {
    id: "sealed-nectar",
    kind: "book",
    title: { ar: "الرحيق المختوم", en: "The Sealed Nectar" },
    author: { ar: "صفيّ الرحمن المباركفوري", en: "Safi-ur-Rahman al-Mubarakpuri" },
    paths: ["/seerah", "/sahabah", "/jihad", "/faq-non-muslims"],
  },
  {
    id: "islamweb-fatwa",
    kind: "fatwa",
    title: { ar: "مركز الفتوى — إسلام ويب", en: "Fatwa Centre — IslamWeb" },
    author: { ar: "هيئة علماء إسلام ويب", en: "IslamWeb scholarly board" },
    url: "https://www.islamweb.net",
    paths: ["/questions", "/objections", "/women-in-islam", "/sharia-myths", "/apostasy-freedom"],
  },
];

export function referencesForPath(path: string): ScholarlyReference[] {
  return REFERENCES.filter((r) => r.paths.includes(path));
}

/** الصفحات التي يمكن ربط المراجع بها في لوحة الإدارة. */
export const LINKABLE_PATHS: { path: string; label: string }[] = [
  { path: "/prayer", label: "الصلاة" },
  { path: "/taharah", label: "الطهارة" },
  { path: "/zakat", label: "الزكاة" },
  { path: "/fasting", label: "الصيام" },
  { path: "/questions", label: "الأسئلة والشبهات" },
  { path: "/faq-non-muslims", label: "أسئلة غير المسلمين" },
  { path: "/objections", label: "الردود على الاعتراضات" },
  { path: "/return-to-allah", label: "العودة إلى الله" },
  { path: "/paths", label: "لوحة المسارات" },
  { path: "/islam-10", label: "الإسلام في ١٠ دقائق" },
  { path: "/seerah", label: "السيرة" },
  { path: "/akhlaq", label: "الأخلاق" },
  { path: "/hereafter", label: "الآخرة" },
  { path: "/qadar", label: "القدر" },
  { path: "/women-in-islam", label: "المرأة في الإسلام" },
  { path: "/sharia-myths", label: "شبهات الشريعة" },
  { path: "/science-quran", label: "القرآن والعلم" },
  { path: "/quran-first-time", label: "القرآن لأوّل مرّة" },
  { path: "/hadith-authority", label: "حجّيّة السنّة" },
  { path: "/companions", label: "المرافقون" },
];

/** التمثيل المخزَّن في قاعدة المحتوى لمرجع أضافه مسؤول. */
export type StoredReference = {
  kind: ReferenceKind;
  author: string;
  publisher?: string;
  year?: string;
  url?: string;
  paths: string[];
};

export function encodeReference(r: StoredReference): string {
  return JSON.stringify(r, null, 2);
}

export function decodeReference(body: string): StoredReference | null {
  try {
    const parsed = JSON.parse(body) as StoredReference;
    if (!parsed || typeof parsed !== "object") return null;
    return { ...parsed, paths: Array.isArray(parsed.paths) ? parsed.paths : [] };
  } catch {
    return null;
  }
}

/** kind + locale المستخدَمان لتخزين المراجع داخل جدول المحتوى. */
export const REFERENCE_CMS_KIND = "glossary" as const;
export const REFERENCE_CMS_LOCALE = "ref";
