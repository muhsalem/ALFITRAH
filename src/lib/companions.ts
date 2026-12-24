// سجلّ المرافقين البشريّين الموثّقين — من يردّ على الزائر شخصيًّا.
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

/**
 * فارغة عمدًا: لا يُضاف اسم إلّا لشخص حقيقيّ وافق على النشر،
 * ومعه مستند توثيق محفوظ يبيّن من وثّقه ومتى.
 */
export const COMPANIONS: Companion[] = [];

/** المرافقون المناسبون لموضوع معيّن. */
export function companionsFor(topic: CompanionTopic): Companion[] {
  return COMPANIONS.filter((c) => c.topics.includes(topic));
}
