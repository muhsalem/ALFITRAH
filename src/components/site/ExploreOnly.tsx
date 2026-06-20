type Lang = "ar" | "en";

const CONTENT = {
  ar: {
    eyebrow: "استكشف فقط — بلا التزام",
    title: "لستَ مضطرًا لاتّخاذ قرار اليوم",
    intro:
      "هذه المنصّة ليست فخًّا. تستطيع أن تقرأ، وتسمع، وتسأل، وتغادر — دون أن يطلب منك أحدٌ شيئًا. الإسلام لا يُفرَض، يُكتشَف.",
    promises: [
      { t: "بلا تسجيل", d: "لا حساب، لا بريد إلكتروني، لا متابعة." },
      { t: "بلا ضغط", d: "لا أحد سيلاحقك أو يطالبك بقرار." },
      { t: "أسئلتك محترمة", d: "كلّ سؤال — حتى الصعب — له مكان هنا." },
      { t: "وقتُك مِلكُك", d: "خذ شهرًا، أو سنة. الله لا يستعجل القلوب." },
    ],
    paths: [
      { t: "اقرأ القرآن أوّلًا", d: "بترجمةٍ بلغتك — ثم احكم.", href: "#listen" },
      { t: "قارن الأديان", d: "بهدوء، بلا تحيّز.", href: "#compare" },
      { t: "أدلّة عقلية", d: "للملحدين والباحثين عن البرهان.", href: "/for-atheists" },
      { t: "حوار مع المسيحية", d: "أسئلة صادقة لأهل الكتاب.", href: "/for-christians" },
    ],
    note: "حين — وإن — تجد الحقّ، ستعرفه. ولن تحتاج إلى إذنٍ منّا.",
  },
  en: {
    eyebrow: "JUST EXPLORE — NO COMMITMENT",
    title: "You don't have to decide today",
    intro:
      "This platform is not a trap. You can read, listen, ask, and leave — no one will ask anything of you. Islam is not imposed; it's discovered.",
    promises: [
      { t: "No sign-up", d: "No account, no email, no follow-up." },
      { t: "No pressure", d: "No one will chase you or demand a decision." },
      { t: "Your questions matter", d: "Every question — even the hard ones — belongs here." },
      { t: "Your time is yours", d: "Take a month, or a year. God does not rush hearts." },
    ],
    paths: [
      { t: "Read the Qur'an first", d: "In your language — then judge.", href: "#listen" },
      { t: "Compare religions", d: "Calmly, without bias.", href: "#compare" },
      { t: "Rational proofs", d: "For atheists and seekers of evidence.", href: "/for-atheists" },
      { t: "A dialogue with Christianity", d: "Honest questions for People of the Book.", href: "/for-christians" },
    ],
    note: "When — and if — you find the truth, you'll know. You won't need our permission.",
  },
} as const;

export function ExploreOnly({ lang = "ar" }: { lang?: Lang }) {
  const isAr = lang === "ar";
  const c = CONTENT[lang];
  return (
    <section
      id="explore"
      dir={isAr ? "rtl" : "ltr"}
      className="py-24 md:py-32 px-6"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
            {c.eyebrow}
          </div>
          <h2
            className={`text-3xl md:text-5xl font-bold text-primary mb-4 text-balance ${
              isAr ? "font-arabic" : "font-display"
            }`}
          >
            {c.title}
          </h2>
          <p
            className={`text-foreground/75 max-w-2xl mx-auto leading-loose ${
              isAr ? "font-arabic text-lg" : ""
            }`}
          >
            {c.intro}
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {c.promises.map((p) => (
            <div
              key={p.t}
              className="p-6 rounded-2xl border border-border/60 bg-secondary/30 text-center"
            >
              <div
                className={`text-lg font-bold text-primary mb-2 ${
                  isAr ? "font-arabic" : "font-display"
                }`}
              >
                ✓ {p.t}
              </div>
              <p
                className={`text-sm text-foreground/70 leading-relaxed ${
                  isAr ? "font-arabic" : ""
                }`}
              >
                {p.d}
              </p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {c.paths.map((p) => (
            <a
              key={p.t}
              href={p.href}
              className="group flex items-center justify-between gap-4 p-6 rounded-2xl border border-border/60 bg-background hover:border-gold/50 hover:shadow-elegant transition-all"
            >
              <div>
                <h3
                  className={`text-lg font-bold text-primary mb-1 group-hover:text-gold transition-colors ${
                    isAr ? "font-arabic" : "font-display"
                  }`}
                >
                  {p.t}
                </h3>
                <p
                  className={`text-sm text-foreground/70 ${
                    isAr ? "font-arabic" : ""
                  }`}
                >
                  {p.d}
                </p>
              </div>
              <span className="shrink-0 text-gold text-xl group-hover:translate-x-1 transition-transform">
                {isAr ? "←" : "→"}
              </span>
            </a>
          ))}
        </div>

        <p
          className={`mt-10 text-center text-foreground/60 italic ${
            isAr ? "font-arabic text-lg" : ""
          }`}
        >
          {c.note}
        </p>
      </div>
    </section>
  );
}
