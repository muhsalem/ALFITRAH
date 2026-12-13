// Content provenance & review registry (Trust System).
// Every public content page should have an entry here. Missing entries render
// an explicit "under review" state instead of pretending the page is vetted.
import { BOOKS } from "@/lib/books";

export type Certainty = "agreed" | "disputed" | "informational";

export type TrustRecord = {
  /** Who wrote/compiled the page (team or named person). */
  author: string;
  authorEn: string;
  /** Who reviewed it against Qur'an/Sunnah + mainstream Sunni scholarship. */
  reviewer: string | null;
  reviewerEn: string | null;
  /** ISO date (YYYY-MM) of the last review. */
  lastReview: string | null;
  /** Number of primary sources cited on the page. */
  sources: number;
  certainty: Certainty;
  /** Optional short note about scope/limitations. */
  note?: string;
  noteEn?: string;
};

export const CERTAINTY_LABEL: Record<Certainty, { ar: string; en: string; hint: string; hintEn: string }> = {
  agreed: {
    ar: "متّفق عليه",
    en: "Agreed upon",
    hint: "مسألة محلّ إجماع أو اتّفاق بين أهل السنّة والجماعة.",
    hintEn: "A matter of consensus among mainstream Sunni scholarship.",
  },
  disputed: {
    ar: "فيه خلاف معتبر",
    en: "Scholarly difference",
    hint: "للمسألة أكثر من قولٍ معتبر؛ ما هنا عرضٌ للأقوال لا ترجيحٌ مُلزِم.",
    hintEn: "More than one valid scholarly position exists; this is a presentation, not a binding ruling.",
  },
  informational: {
    ar: "تعريفيّ لا فتوى",
    en: "Informational, not a fatwa",
    hint: "محتوى تعريفيّ عامّ. للأحكام الشخصيّة راجع عالمًا مؤهَّلًا في بلدك.",
    hintEn: "General information. For personal rulings consult a qualified scholar in your area.",
  },
};

const TEAM = "فريق تحرير الفطرة";
const TEAM_EN = "Al-Fitrah editorial team";

function rec(p: Partial<TrustRecord> & { sources: number; certainty: Certainty }): TrustRecord {
  return {
    author: TEAM,
    authorEn: TEAM_EN,
    reviewer: null,
    reviewerEn: null,
    lastReview: null,
    ...p,
  };
}

export const TRUST_REGISTRY: Record<string, TrustRecord> = {
  "/about": rec({ sources: 0, certainty: "informational", note: "صفحة تعريفيّة بالمنصّة ومنهجها وليست فتوى.", noteEn: "An overview of the platform and its method, not a fatwa." }),
  "/patience": rec({ author: "نص بمساعدة الذكاء الاصطناعي", authorEn: "AI-assisted text", reviewer: null, reviewerEn: null, lastReview: null, sources: 4, certainty: "informational", note: "المراجعة البشرية والشرعية لم تتم بعد؛ ذكر المصادر ليس اعتمادًا للنص.", noteEn: "Human and scholarly review is pending; cited sources do not certify this text." }),
  "/battles": rec({ author: "نص بمساعدة الذكاء الاصطناعي", authorEn: "AI-assisted text", reviewer: null, reviewerEn: null, lastReview: null, sources: 6, certainty: "informational", note: "المراجعة البشرية والشرعية لم تتم بعد؛ ذكر المصادر ليس اعتمادًا للنص.", noteEn: "Human and scholarly review is pending; cited sources do not certify this text." }),
  "/ghurba": rec({ author: "نص بمساعدة الذكاء الاصطناعي", authorEn: "AI-assisted text", reviewer: null, reviewerEn: null, lastReview: null, sources: 4, certainty: "informational", note: "المراجعة البشرية والشرعية لم تتم بعد؛ ذكر المصادر ليس اعتمادًا للنص.", noteEn: "Human and scholarly review is pending; cited sources do not certify this text." }),
  "/books": rec({ sources: 0, certainty: "informational" }),
  ...Object.fromEntries(BOOKS.map((book) => [
    `/books/${book.id}`,
    rec({
      author: "نص بمساعدة الذكاء الاصطناعي",
      authorEn: "AI-assisted text",
      sources: new Set(book.chapters.flatMap((chapter) => chapter.citations.map((citation) =>
        citation.type === "quran" ? `quran:${citation.surahNumber}:${citation.ayah}` : `hadith:${citation.collectionEn}:${citation.number}`,
      ))).size,
      certainty: "informational",
      note: "المراجعة البشرية والشرعية لم تتم بعد؛ ذكر المصادر ليس اعتمادًا للنص.",
      noteEn: "Human and scholarly review is pending; cited sources do not certify this text.",
    }),
  ])),
  "/prayer": rec({ sources: 6, certainty: "agreed" }),
  "/taharah": rec({ sources: 5, certainty: "agreed" }),
  "/zakat": rec({ sources: 5, certainty: "disputed", note: "تفاصيل النِّصاب والأصناف تختلف بين المذاهب.", noteEn: "Nisab details and categories differ between schools." }),
  "/fasting": rec({ sources: 5, certainty: "agreed" }),
  "/akhlaq": rec({ sources: 4, certainty: "agreed" }),
  "/seerah": rec({ sources: 6, certainty: "agreed" }),
  "/sahabah": rec({ sources: 4, certainty: "agreed" }),
  "/hereafter": rec({ sources: 5, certainty: "agreed" }),
  "/qadar": rec({ sources: 4, certainty: "agreed" }),
  "/hadith-authority": rec({ reviewer: null, reviewerEn: null, lastReview: null, sources: 5, certainty: "agreed" }),
  "/women-in-islam": rec({ sources: 6, certainty: "disputed" }),
  "/jihad": rec({ sources: 5, certainty: "disputed" }),
  "/sharia-myths": rec({ sources: 5, certainty: "disputed" }),
  "/slavery-islam": rec({ reviewer: null, reviewerEn: null, lastReview: null, sources: 4, certainty: "disputed" }),
  "/apostasy-freedom": rec({ reviewer: null, reviewerEn: null, lastReview: null, sources: 5, certainty: "disputed", note: "من أكثر المسائل خلافًا بين المعاصرين؛ عُرضت الأقوال دون ترجيحٍ مُلزِم.", noteEn: "One of the most debated contemporary issues; positions are presented without a binding preference." }),
  "/terrorism-islam": rec({ reviewer: null, reviewerEn: null, lastReview: null, sources: 5, certainty: "agreed" }),
  "/science-quran": rec({ reviewer: null, reviewerEn: null, lastReview: null, sources: 4, certainty: "informational", note: "الإعجاز العلميّ ليس أصلًا في الاستدلال؛ يُقدَّم كإشاراتٍ لا كبراهين قاطعة.", noteEn: "Scientific indications are presented as signs, not as decisive proofs." }),
  "/atheism-response": rec({ sources: 4, certainty: "informational" }),
  "/for-atheists": rec({ sources: 4, certainty: "informational" }),
  "/for-christians": rec({ sources: 5, certainty: "informational" }),
  "/judaism-islam": rec({ sources: 4, certainty: "informational" }),
  "/hinduism-islam": rec({ sources: 3, certainty: "informational" }),
  "/buddhism-islam": rec({ sources: 3, certainty: "informational" }),
  "/old-testament-violence": rec({ reviewer: null, reviewerEn: null, lastReview: null, sources: 4, certainty: "informational" }),
  "/agnostic": rec({ sources: 3, certainty: "informational" }),
  "/seeking-meaning": rec({ sources: 3, certainty: "informational" }),
  "/playbook": rec({ sources: 4, certainty: "informational" }),
  "/ai-policy": rec({ sources: 0, certainty: "informational" }),
  "/safeguarding": rec({ sources: 0, certainty: "informational" }),
  "/en/why-bayyinah": rec({ sources: 0, certainty: "informational", note: "صفحة تعريفيّة بتموضع المنصّة وسياساتها، لا محتوى شرعيًّا.", noteEn: "Editorial positioning page, not religious content." }),
  "/questions": rec({ sources: 6, certainty: "disputed", note: "عرضٌ للشبهات والأجوبة؛ بعض المسائل فيها خلافٌ معتبر بين أهل العلم.", noteEn: "Objections and answers; some issues carry valid scholarly differences." }),
  "/faq-non-muslims": rec({ sources: 8, certainty: "informational", note: "أجوبة تعريفيّة موجزة لغير المسلمين مع مصادرها.", noteEn: "Concise introductory answers for non-Muslims, with sources." }),
  "/return-to-allah": rec({ sources: 5, certainty: "agreed" }),
  "/paths": rec({ sources: 0, certainty: "informational", note: "خريطة مسارات تنقلك إلى صفحات المحتوى مع بيان حالة مراجعتها، وليست محتوى شرعيًّا مستقلًّا.", noteEn: "A navigation map into content pages with their review status, not standalone religious content." }),
  "/companions": rec({ sources: 0, certainty: "informational", note: "خدمة مرافقة بشريّة تخضع لسياسة الحماية؛ لا تُقدَّم فيها فتاوى.", noteEn: "Human companionship service under our safeguarding policy; no fatwas are issued." }),
  "/why-bayyinah": rec({ sources: 0, certainty: "informational", note: "صفحة تعريفيّة بتموضع المنصّة وسياساتها، لا محتوى شرعيًّا.", noteEn: "Editorial positioning page, not religious content." }),
};

export function getTrust(path: string): TrustRecord | null {
  return TRUST_REGISTRY[path] ?? null;
}
