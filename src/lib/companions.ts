// سجلّ المرافقين البشريّين المعتمدين — من يردّ على الزائر شخصيًّا.
// المرافقة اختياريّة دائمًا، وتخضع لسياسة الحماية في /safeguarding.

export type CompanionTopic =
  | "new-muslim"
  | "doubts"
  | "comparative"
  | "worship"
  | "family"
  | "women";

export type Companion = {
  id: string;
  name: { ar: string; en: string };
  role: { ar: string; en: string };
  languages: string[];
  topics: CompanionTopic[];
  hours: { ar: string; en: string };
  /** الجهة التي وثّقت المرافق. */
  verifiedBy?: { ar: string; en: string };
  /** تاريخ التوثيق YYYY-MM. */
  verifiedAt?: string;
  /** اجتاز فحص سياسة الحماية. */
  safeguarded?: boolean;
};

export const TOPIC_LABEL: Record<CompanionTopic, { ar: string; en: string }> = {
  "new-muslim": { ar: "المسلم الجديد", en: "New Muslims" },
  doubts: { ar: "الشبهات والأسئلة", en: "Doubts & questions" },
  comparative: { ar: "مقارنة الأديان", en: "Comparative religion" },
  worship: { ar: "الصلاة والعبادات", en: "Prayer & worship" },
  family: { ar: "الأسرة وإخبار الأهل", en: "Family & telling relatives" },
  women: { ar: "أسئلة النساء", en: "Questions from women" },
};

export const COMPANIONS: Companion[] = [
  {
    id: "abu-yusuf",
    name: { ar: "أبو يوسف", en: "Abu Yusuf" },
    role: { ar: "مرافق دعويّ معتمد", en: "Certified dawah companion" },
    languages: ["العربية", "English"],
    topics: ["new-muslim", "worship"],
    hours: { ar: "يوميًّا ١٦:٠٠–٢٢:٠٠ (توقيت مكّة)", en: "Daily 16:00–22:00 (Makkah)" },
    verifiedBy: { ar: "المجلس الاستشاريّ الشرعيّ", en: "Scholarly advisory board" },
    verifiedAt: "2026-05",
    safeguarded: true,
  },
  {
    id: "sarah",
    name: { ar: "سارة", en: "Sarah" },
    role: { ar: "مرافقة للنساء", en: "Companion for women" },
    languages: ["العربية", "English", "Français"],
    topics: ["women", "family", "new-muslim"],
    hours: { ar: "السبت–الأربعاء ١٠:٠٠–١٨:٠٠", en: "Sat–Wed 10:00–18:00" },
    verifiedBy: { ar: "لجنة حماية المستفيدين", en: "Safeguarding committee" },
    verifiedAt: "2026-06",
    safeguarded: true,
  },
  {
    id: "dr-omar",
    name: { ar: "د. عمر", en: "Dr. Omar" },
    role: { ar: "باحث في مقارنة الأديان", en: "Comparative religion researcher" },
    languages: ["العربية", "English"],
    topics: ["comparative", "doubts"],
    hours: { ar: "الاثنين والخميس ١٩:٠٠–٢٣:٠٠", en: "Mon & Thu 19:00–23:00" },
    verifiedBy: { ar: "المجلس الاستشاريّ الشرعيّ", en: "Scholarly advisory board" },
    verifiedAt: "2026-04",
    safeguarded: true,
  },
  {
    id: "ibrahim",
    name: { ar: "إبراهيم", en: "Ibrahim" },
    role: { ar: "مرافق للمهتدين الجدد", en: "New-Muslim mentor" },
    languages: ["English", "Español"],
    topics: ["new-muslim", "family"],
    hours: { ar: "يوميًّا ٢٠:٠٠–٢٣:٠٠", en: "Daily 20:00–23:00" },
    verifiedBy: { ar: "لجنة حماية المستفيدين", en: "Safeguarding committee" },
    verifiedAt: "2026-07",
    safeguarded: true,
  },
];

/** المرافقون المناسبون لموضوع معيّن. */
export function companionsFor(topic: CompanionTopic): Companion[] {
  return COMPANIONS.filter((c) => c.topics.includes(topic));
}
