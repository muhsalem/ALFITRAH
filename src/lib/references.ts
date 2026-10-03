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

type LocalisedReferenceText = { title: string; author: string };

const REFERENCE_TRANSLATIONS: Record<string, Partial<Record<string, LocalisedReferenceText>>> = {
  "tafsir-tabari": {
    fr: { title: "Jāmiʿ al-Bayān (Tafsīr d’al-Ṭabarī)", author: "Ibn Jarīr al-Ṭabarī" }, az: { title: "Game3 el-Bayan (Tafseer el-Tabari)", author: "Ibn Gareer el-Tabari" }, es: { title: "Jāmiʿ al-Bayān (Tafsir de al-Tabari)", author: "Ibn Jarir al-Tabari" }, pt: { title: "Jāmiʿ al-Bayān (Tafsir de al-Tabari)", author: "Ibn Jarir al-Tabari" }, de: { title: "Jāmiʿ al-Bayān (Tafsir at-Tabari)", author: "Ibn Jarir at-Tabari" }, ru: { title: "Джами аль-Баян (тафсир ат-Табари)", author: "Ибн Джарир ат-Табари" }, tr: { title: "Câmiu'l-Beyân (Taberî Tefsiri)", author: "İbn Cerîr et-Taberî" }, id: { title: "Jāmiʿ al-Bayān (Tafsir ath-Tabari)", author: "Ibnu Jarir ath-Tabari" }, hi: { title: "जामिउल-बयान (तफ़सीर अत-तबरी)", author: "इब्न जरीर अत-तबरी" }, ur: { title: "جامع البیان (تفسیر طبری)", author: "ابن جریر طبری" }, zh: { title: "《经义汇解》（塔巴里经注）", author: "伊本·哲里尔·塔巴里" }, ja: { title: "『クルアーン解釈集成』（タバリー注釈）", author: "イブン・ジャリール・アッ＝タバリー" },
  },
  "sahih-bukhari": {
    fr: { title: "Sahih al-Bukhari", author: "Muhammad ibn Ismaïl al-Bukhari" }, az: { title: "Sa7ee7 el-Bukhari", author: "Muhammad ibn Isma3eel el-Bukhari" }, es: { title: "Sahih al-Bujari", author: "Muhammad ibn Ismaíl al-Bujari" }, pt: { title: "Sahih al-Bukhari", author: "Muhammad ibn Ismail al-Bukhari" }, de: { title: "Sahih al-Bukhari", author: "Muhammad ibn Ismail al-Bukhari" }, ru: { title: "Сахих аль-Бухари", author: "Мухаммад ибн Исмаил аль-Бухари" }, tr: { title: "Sahih-i Buhari", author: "Muhammed bin İsmail el-Buhari" }, id: { title: "Sahih al-Bukhari", author: "Muhammad bin Ismail al-Bukhari" }, hi: { title: "सहीह अल-बुख़ारी", author: "मुहम्मद बिन इस्माईल अल-बुख़ारी" }, ur: { title: "صحیح البخاری", author: "محمد بن اسماعیل بخاری" }, zh: { title: "《布哈里圣训实录》", author: "穆罕默德·本·伊斯玛仪·布哈里" }, ja: { title: "『サヒーフ・アル＝ブハーリー』", author: "ムハンマド・イブン・イスマーイール・アル＝ブハーリー" },
  },
  "sahih-muslim": {
    fr: { title: "Sahih Muslim", author: "Muslim ibn al-Hajjaj" }, az: { title: "Sa7ee7 Muslim", author: "Muslim ibn el-7aggag" }, es: { title: "Sahih Muslim", author: "Muslim ibn al-Hajjaj" }, pt: { title: "Sahih Muslim", author: "Muslim ibn al-Hajjaj" }, de: { title: "Sahih Muslim", author: "Muslim ibn al-Haddschadsch" }, ru: { title: "Сахих Муслим", author: "Муслим ибн аль-Хаджжадж" }, tr: { title: "Sahih-i Müslim", author: "Müslim bin Haccac" }, id: { title: "Sahih Muslim", author: "Muslim bin al-Hajjaj" }, hi: { title: "सहीह मुस्लिम", author: "मुस्लिम बिन अल-हज्जाज" }, ur: { title: "صحیح مسلم", author: "مسلم بن حجاج" }, zh: { title: "《穆斯林圣训实录》", author: "穆斯林·本·哈贾吉" },
  },
  "fiqh-sunnah": {
    fr: { title: "Fiqh as-Sunnah", author: "Sayyid Sabiq" }, az: { title: "Fiqh el-Sunna", author: "Sayyed Sabe2" }, es: { title: "Fiqh as-Sunnah", author: "Sayyid Sabiq" }, pt: { title: "Fiqh as-Sunnah", author: "Sayyid Sabiq" }, de: { title: "Fiqh as-Sunnah", author: "Sayyid Sabiq" }, ru: { title: "Фикх ас-Сунна", author: "Сайид Сабик" }, tr: { title: "Fıkhu's-Sünne", author: "Seyyid Sabık" }, id: { title: "Fiqih Sunnah", author: "Sayyid Sabiq" }, hi: { title: "फ़िक़्ह अस-सुन्नह", author: "सैय्यद साबिक़" }, ur: { title: "فقہ السنہ", author: "سید سابق" }, zh: { title: "《圣行教法学》", author: "赛义德·萨比格" },
  },
  "sealed-nectar": {
    fr: { title: "Le Nectar cacheté", author: "Safi-ur-Rahman al-Mubarakpuri" }, az: { title: "El-Ra7ee2 el-Makhtoum", author: "Safi el-Ra7man el-Mubarakfouri" }, es: { title: "El néctar sellado", author: "Safi-ur-Rahman al-Mubarakpuri" }, pt: { title: "O Néctar Selado", author: "Safi-ur-Rahman al-Mubarakpuri" }, de: { title: "Der versiegelte Nektar", author: "Safi-ur-Rahman al-Mubarakpuri" }, ru: { title: "Запечатанный нектар", author: "Сафи ар-Рахман аль-Мубаракфури" }, tr: { title: "Mühürlü Nektar", author: "Safiyyurrahman el-Mübarekfurî" }, id: { title: "Sirah Nabawiyah: Ar-Rahiq al-Makhtum", author: "Shafiyurrahman al-Mubarakfuri" }, hi: { title: "अर-रहीक़ अल-मख़तूम", author: "सफ़ीउर्रहमान अल-मुबारकपुरी" }, ur: { title: "الرحیق المختوم", author: "صفی الرحمن مبارکپوری" }, zh: { title: "《封印的甘露》", author: "萨菲·拉赫曼·穆巴拉克普里" },
  },
};

export function referenceTextForLocale(reference: ScholarlyReference, locale: string): LocalisedReferenceText {
  const translated = REFERENCE_TRANSLATIONS[reference.id]?.[locale];
  if (translated) return translated;
  if (locale === "ar") return { title: reference.title.ar, author: reference.author.ar };
  return { title: reference.title.en, author: reference.author.en };
}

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
