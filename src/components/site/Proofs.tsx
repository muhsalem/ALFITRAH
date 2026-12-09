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
  [{
    type: "hadith",
    collectionAr: "صحيح البخاري",
    collectionEn: "Sahih al-Bukhari",
    number: "4992",
    gradeAr: "صحيح",
    gradeEn: "Sahih (authentic)",
    url: "https://sunnah.com/bukhari:4992",
  }],
  [
    { type: "quran", surahNumber: 2, surahAr: "البقرة", surahEn: "Al-Baqarah", ayah: "23" },
  ],
];

const CONTENT = {
  ar: {
    eyebrow: "البراهين",
    title: "لماذا القرآن ليس كلامَ بشر؟",
    intro: "أوجه استدلال وتأمل في القرآن؛ تُفحص في سياقها، ولا تُختزل في دعاوى علمية قطعية أو أرقام غير موثّقة.",
    cards: [
      {
        tag: "🔬",
        title: "التأمل في الخلق",
        body: "يدعو القرآن إلى التأمل في الخلق. بعض ربط الآيات باكتشافات حديثة محل نقاش تفسيري وعلمي؛ لا تُقدّم هذه القراءات بوصفها برهانًا تجريبيًا قاطعًا أو بديلًا عن التفسير والسياق.",
        ref: "النجم 45–46 · الذاريات 47 · الرحمن 19–20 · فصلت 11",
      },
      {
        tag: "🔮",
        title: "نبوءاتٌ تحقّقت",
        body: "تذكر سورة الروم الغلبة بعد الهزيمة في بضع سنين، وتذكر سورة الحجر حفظ القرآن. تقييم التفاصيل التاريخية يحتاج مصادر محددة؛ وحفظ القرآن لا ينفي القراءات المعتبرة واختلاف بعض أوجه الأداء.",
        ref: "الروم 2–4 · الحجر 9",
      },
      {
        tag: "📜",
        title: "حفظٌ مذهل",
        body: "انتقل القرآن بالحفظ والكتابة عبر الأجيال، وتوجد قراءات معتبرة، مثل حفص وورش. لا نذكر عددًا عالميًا للحفّاظ دون إحصاء موثّق.",
        ref: "الحفظ والنقل والقراءات",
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
    intro: "Approaches to reflection and evidence, examined in context rather than reduced to definitive scientific claims or unsourced statistics.",
    cards: [
      {
        tag: "🔬",
        title: "Reflection on creation",
        body: "The Quran invites reflection on creation. Linking its verses to modern discoveries involves debated interpretation and scientific assessment, not decisive experimental proof or a substitute for context and tafsir.",
        ref: "Najm 45–46 · Dhariyat 47 · Rahman 19–20 · Fussilat 11",
      },
      {
        tag: "🔮",
        title: "Prophecies fulfilled",
        body: "Surah al-Rum describes victory after defeat within a few years; Surah al-Hijr speaks of preservation. Historical details require specific sources. Preservation does not exclude recognized readings and differences in recitation.",
        ref: "Rum 2–4 · Hijr 9",
      },
      {
        tag: "📜",
        title: "Unmatched preservation",
        body: "The Quran has been transmitted through memorization and writing across generations, with recognized readings such as Hafs and Warsh. No worldwide number of memorizers is claimed without documented statistics.",
        ref: "Memorization, transmission and readings",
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
