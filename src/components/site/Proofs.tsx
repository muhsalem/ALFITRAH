import { CitationRow, type CitationProps } from "@/components/site/Citation";

type Lang = "ar" | "en";

const PROOF_CITATIONS: CitationProps[][] = [
  [
    { type: "quran", surahNumber: 53, surahAr: "النجم", surahEn: "An-Najm", ayah: "45-46" },
    { type: "quran", surahNumber: 51, surahAr: "الذاريات", surahEn: "Adh-Dhariyat", ayah: "47" },
    { type: "quran", surahNumber: 55, surahAr: "الرحمن", surahEn: "Ar-Rahman", ayah: "19-20" },
    { type: "quran", surahNumber: 41, surahAr: "فصلت", surahEn: "Fussilat", ayah: "11" },
  ],
  [
    { type: "quran", surahNumber: 30, surahAr: "الروم", surahEn: "Ar-Rum", ayah: "2-4" },
    { type: "quran", surahNumber: 15, surahAr: "الحجر", surahEn: "Al-Hijr", ayah: "9" },
  ],
  [],
  [
    { type: "quran", surahNumber: 2, surahAr: "البقرة", surahEn: "Al-Baqarah", ayah: "23" },
  ],
];

const CONTENT = {
  ar: {
    eyebrow: "البراهين",
    title: "لماذا القرآن ليس كلامَ بشر؟",
    intro: "ثلاثة براهين يستطيع أيُّ عاقلٍ أن يتحقّق منها بنفسه — بلا إيمانٍ مسبق.",
    cards: [
      {
        tag: "🔬",
        title: "إعجازٌ علميّ",
        body: "وصف القرآنُ مراحلَ الجنين، توسّعَ الكون، البرزخَ بين البحرَين، وأصلَ الكون من «دخان» — قبل ١٤٠٠ سنة، حين كانوا يظنّون الأرضَ مسطّحة. كيف عرف رجلٌ أُمّيٌّ في صحراء؟",
        ref: "النجم 45–46 · الذاريات 47 · الرحمن 19–20 · فصلت 11",
      },
      {
        tag: "🔮",
        title: "نبوءاتٌ تحقّقت",
        body: "تنبّأ بانتصار الروم بعد هزيمتهم خلال «بضع سنين» (3–9) — وحدث. وأخبر أنّ القرآن سيُحفظ من التحريف — ولا يزال نصًّا واحدًا في كلّ مصحفٍ على الأرض منذ ١٤ قرنًا.",
        ref: "الروم 2–4 · الحجر 9",
      },
      {
        tag: "📜",
        title: "حفظٌ مذهل",
        body: "أكثر من ١٠ ملايين مسلم يحفظون القرآن كاملًا غيبًا اليوم — بنفس الحروف، بنفس الترتيب. أيّ كتابٍ آخر في التاريخ نال هذا الحفظ؟",
        ref: "إحصاءات معاصرة",
      },
      {
        tag: "🧠",
        title: "تحدٍّ مفتوح",
        body: "تحدّى القرآنُ العربَ — وهم أبلغُ أهل الأرض في زمنهم — أن يأتوا بسورةٍ واحدةٍ مثله. ١٤ قرنًا، ولم يستطع أحد. ولا حتى أعداؤه.",
        ref: "البقرة 23",
      },
    ],
    cta: "اقرأ القرآن بلغتك",
    ctaHref: "https://quran.com",
  },
  en: {
    eyebrow: "THE EVIDENCE",
    title: "Why the Qur'an is not a human book",
    intro: "Three proofs any honest mind can verify — no prior faith required.",
    cards: [
      {
        tag: "🔬",
        title: "Scientific signs",
        body: "The Qur'an described embryo stages, the expanding universe, a barrier between two seas, and the universe originating from 'smoke' — 1,400 years ago, when people thought the Earth was flat. How did an unlettered man in the desert know?",
        ref: "Najm 45–46 · Dhariyat 47 · Rahman 19–20 · Fussilat 11",
      },
      {
        tag: "🔮",
        title: "Prophecies fulfilled",
        body: "It foretold the Romans' victory within 'a few years' (3–9) after their defeat — and it happened. It also declared the Qur'an would be preserved unchanged — and it is, identical in every copy on Earth for 14 centuries.",
        ref: "Rum 2–4 · Hijr 9",
      },
      {
        tag: "📜",
        title: "Unmatched preservation",
        body: "Over 10 million Muslims memorize the entire Qur'an by heart today — same letters, same order. What other book in history has reached this?",
        ref: "Contemporary statistics",
      },
      {
        tag: "🧠",
        title: "An open challenge",
        body: "The Qur'an challenged the Arabs — the most eloquent people of their time — to produce a single chapter like it. 14 centuries later, no one has. Not even its enemies.",
        ref: "Baqarah 23",
      },
    ],
    cta: "Read the Qur'an in your language",
    ctaHref: "https://quran.com",
  },
} as const;

export function Proofs({ lang = "ar" }: { lang?: Lang }) {
  const isAr = lang === "ar";
  const c = CONTENT[lang];
  return (
    <section
      id="proofs"
      dir={isAr ? "rtl" : "ltr"}
      className="py-24 md:py-32 px-6 bg-secondary/40"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
            {c.eyebrow}
          </div>
          <h2
            className={`text-3xl md:text-5xl font-bold text-primary mb-3 text-balance ${
              isAr ? "font-arabic" : "font-display"
            }`}
          >
            {c.title}
          </h2>
          <p className={`text-muted-foreground max-w-2xl mx-auto ${isAr ? "font-arabic text-lg" : ""}`}>
            {c.intro}
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {c.cards.map((card, idx) => (
            <article
              key={card.title}
              className="bg-card border border-border/60 rounded-2xl p-7 hover:border-gold/50 hover:shadow-elegant transition-all"
            >
              <div className="text-4xl mb-3">{card.tag}</div>
              <h3 className={`text-xl font-bold text-primary mb-3 ${isAr ? "font-arabic" : "font-display"}`}>
                {card.title}
              </h3>
              <p className={`text-foreground/85 leading-loose mb-4 ${isAr ? "font-arabic" : ""}`}>
                {card.body}
              </p>
              {PROOF_CITATIONS[idx]?.length ? (
                <CitationRow items={PROOF_CITATIONS[idx]} lang={lang} />
              ) : (
                <p className="text-xs text-muted-foreground tracking-wide mt-3" dir={isAr ? "rtl" : "ltr"}>
                  {card.ref}
                </p>
              )}
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={c.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex px-7 py-3.5 rounded-full bg-gold-gradient text-primary font-semibold hover:shadow-glow transition ${
              isAr ? "font-arabic" : ""
            }`}
          >
            {c.cta} →
          </a>
        </div>
      </div>
    </section>
  );
}
