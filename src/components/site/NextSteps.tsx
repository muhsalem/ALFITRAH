export function NextSteps({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const isAr = lang === "ar";

  const steps = isAr
    ? [
        { n: "01", t: "اغتسل", b: "اغتسالٌ كامل (غُسْل) للجسد — يرمز لبدايةٍ نقيّة." },
        { n: "02", t: "تعلّم الصلاة", b: "خمس صلوات يوميًا تربطك بربّك مباشرة. ابدأ بـ«اليوتيوب» — درس عمليّ في ١٥ دقيقة." },
        { n: "03", t: "احفظ سورة الفاتحة", b: "آياتٌ قصيرة تُقرأ في كلّ صلاة. تحفظها في يوم واحد." },
        { n: "04", t: "ابحث عن مسجد", b: "أقرب مسجد إليك = عائلةٌ جديدة. لا تتردّد في الذهاب — ستجد ترحيبًا." },
        { n: "05", t: "خذ وقتك مع عائلتك", b: "لا تُجبر إخبارهم اليوم. ادعُ لهم، وكن أحسن ابنٍ وأخ — أخلاقك ستتكلّم قبل لسانك." },
      ]
    : [
        { n: "01", t: "Take a full bath (Ghusl)", b: "A full-body wash symbolizes your pure new beginning." },
        { n: "02", t: "Learn the prayer", b: "Five daily prayers connect you directly to your Lord. Start with a 15-minute YouTube walkthrough." },
        { n: "03", t: "Memorize Al-Fātiḥa", b: "A short chapter recited in every prayer. You can memorize it in one day." },
        { n: "04", t: "Find a mosque", b: "The nearest mosque is your new family. Go — you will be welcomed." },
        { n: "05", t: "Take your time with family", b: "You don't have to tell them today. Pray for them, and be the best son/sibling — your character will speak before your words." },
      ];

  return (
    <section
      id="next"
      className="relative py-24 md:py-32 px-6 bg-secondary/40 overflow-hidden"
      dir={isAr ? "rtl" : "ltr"}
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
            AFTER THE SHAHADA
          </div>
          <h2
            className={`text-4xl md:text-6xl font-bold text-primary mb-3 text-balance ${
              isAr ? "font-arabic" : "font-display"
            }`}
          >
            {isAr ? "رحلتُك تبدأ الآن" : "Your journey begins now"}
          </h2>
          <p className="text-sm text-muted-foreground" dir="ltr">
            {isAr ? "Five simple, practical steps" : "Five simple, practical steps"}
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <p
          className={`text-center max-w-2xl mx-auto mb-12 text-foreground/80 leading-loose ${
            isAr ? "font-arabic text-lg" : ""
          }`}
        >
          {isAr
            ? "قال النبيّ ﷺ: «الإسلامُ يَجُبُّ ما قبلَه» — كلُّ ذنبٍ سابق محا. ابدأ من الصفر."
            : "The Prophet ﷺ said: ‘Islam wipes out what came before it.’ Every past sin is erased. Start from zero."}
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map((s) => (
            <article
              key={s.n}
              className="relative bg-background rounded-2xl p-7 border border-border/60 hover:border-emerald/50 hover:shadow-elegant transition-all group overflow-hidden"
            >
              <div
                className="absolute top-4 left-4 font-display text-6xl text-emerald/10 group-hover:text-emerald/20 transition-colors"
                dir="ltr"
              >
                {s.n}
              </div>
              <h3
                className={`relative text-xl font-bold text-primary mb-3 ${
                  isAr ? "font-arabic" : "font-display"
                }`}
              >
                {s.t}
              </h3>
              <p
                className={`relative text-foreground/80 leading-loose ${
                  isAr ? "font-arabic" : ""
                }`}
              >
                {s.b}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
