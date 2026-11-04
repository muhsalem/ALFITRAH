type Lang = "ar" | "en";

const CONTENT = {
  ar: {
    eyebrow: "بعد الشهادة — خطّتك لـ ٩٠ يومًا",
    title: "٣٠ • ٦٠ • ٩٠ — رحلتك خطوةً بخطوة",
    intro:
      "لا تتعلّم كلّ شيءٍ في يوم. هذه خطّة هادئة، مبنيّة على فقه الواقع، تُناسب من أسلم حديثًا.",
    phases: [
      {
        tag: "اليوم ١ — ٣٠",
        title: "الأساس",
        color: "from-emerald-500/20 to-emerald-500/5",
        items: [
          "تعلَّم الوضوء (٥ دقائق على يوتيوب).",
          "احفظ سورة الفاتحة + ٣ سور قصار (الإخلاص، الفلق، الناس).",
          "صلِّ الصلوات الخمس من اليوم الأوّل بما تستطيع — ومن لم يحفظ الفاتحة يذكر الله في موضعها حتى يتعلّمها.",
          "اقرأ ترجمة جزء عمّ بلغتك (٣٠ سورة قصيرة).",
          "اترك المحرّمات الظاهرة فورًا (الخمر، الخنزير، الربا، العلاقات المحرّمة)، وتعلّم التفاصيل بالتدريج.",
          "لا تُعلن إسلامك للعائلة قبل أن تستقرّ نفسيًا.",
        ],
      },
      {
        tag: "اليوم ٣١ — ٦٠",
        title: "البناء",
        color: "from-gold/20 to-gold/5",
        items: [
          "حافظ على الصلوات الخمس في أوقاتها، وأضِف إليها السنن الرواتب.",
          "تعلّم الغُسل، والطهارة من الجنابة والحيض.",
          "ابدأ بقراءة سيرة النبيّ ﷺ (الرحيق المختوم — مترجم).",
          "تواصل مع مسلمٍ موثوقٍ في مدينتك (مسجد محلّي).",
          "تعلّم أحكام الذبائح والأطعمة الحلال بالتفصيل.",
          "لا تدخل في أيّ معاملة ربويّة جديدة، واعرض قروضك القائمة على عالمٍ موثوق ليرشدك في التخلّص منها.",
        ],
      },
      {
        tag: "اليوم ٦١ — ٩٠",
        title: "الترسيخ",
        color: "from-primary/20 to-primary/5",
        items: [
          "صُم يومًا أو يومَين تطوّعًا (الإثنين/الخميس).",
          "تعلّم أركان الإيمان الستّة جيّدًا.",
          "احفظ ١٠ سور قصار جديدة.",
          "ابدأ بالزكاة الذهنية: راجع دخلك السنوي.",
          "إن أمكن، أعلن إسلامك لمن تثق به أوّلًا.",
          "خطّط لرمضان القادم، أو للعمرة إن استطعت.",
        ],
      },
    ],
    rule: "قاعدة ذهبيّة: الاستمرار خيرٌ من الكَمال. خطوةٌ صغيرة كلّ يوم > قفزةٌ تنقطع بعد أسبوع.",
    hadith:
      "قال النبيُّ ﷺ: «أحبّ الأعمال إلى الله أدومُها وإن قلّ». — متّفق عليه",
  },
  en: {
    eyebrow: "AFTER SHAHADA — YOUR 90-DAY PLAN",
    title: "30 • 60 • 90 — Your journey, step by step",
    intro:
      "Don't try to learn everything in one day. This is a calm, realistic plan built for new Muslims.",
    phases: [
      {
        tag: "DAY 1 — 30",
        title: "Foundation",
        color: "from-emerald-500/20 to-emerald-500/5",
        items: [
          "Learn ablution (wudu) — 5 minutes on YouTube.",
          "Memorize Al-Fatihah + 3 short surahs (Ikhlas, Falaq, Nas).",
          "Pray all five daily prayers from day one, as best you can — if you haven't memorized Al-Fatihah yet, remember Allah in its place until you learn it.",
          "Read a translation of Juz 'Amma in your language (30 short surahs).",
          "Leave the clear prohibitions right away (alcohol, pork, interest, unlawful relationships), and learn the details gradually.",
          "Don't announce your conversion to family until you feel stable.",
        ],
      },
      {
        tag: "DAY 31 — 60",
        title: "Building",
        color: "from-gold/20 to-gold/5",
        items: [
          "Keep the five prayers on time, and add the regular sunnah prayers.",
          "Learn ghusl and ritual purity (janabah, menstruation).",
          "Start reading the Prophet's ﷺ biography (Sealed Nectar — translated).",
          "Connect with a trusted Muslim in your city (local mosque).",
          "Learn the rulings on halal slaughter and food in detail.",
          "Enter no new interest-based dealings, and ask a trusted scholar about any existing loans.",
        ],
      },
      {
        tag: "DAY 61 — 90",
        title: "Establishing",
        color: "from-primary/20 to-primary/5",
        items: [
          "Fast one or two voluntary days (Mondays/Thursdays).",
          "Master the six pillars of faith.",
          "Memorize 10 new short surahs.",
          "Mental zakat: review your annual income.",
          "If possible, tell a trusted person about your conversion.",
          "Plan for next Ramadan, or Umrah if you can.",
        ],
      },
    ],
    rule: "Golden rule: Consistency beats perfection. One small step daily > a big leap that fades in a week.",
    hadith:
      "The Prophet ﷺ said: 'The most beloved deeds to God are the most consistent, even if small.' — Bukhari & Muslim",
  },
} as const;

export function BeginnerSchedule({ lang = "ar" }: { lang?: Lang }) {
  const isAr = lang === "ar";
  const c = CONTENT[lang];
  return (
    <section
      id="schedule"
      dir={isAr ? "rtl" : "ltr"}
      className="py-24 md:py-32 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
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

        <div className="grid md:grid-cols-3 gap-6">
          {c.phases.map((p, i) => (
            <article
              key={p.tag}
              className={`relative rounded-2xl border border-border/60 bg-gradient-to-br ${p.color} p-7 hover:shadow-elegant transition-all`}
            >
              <div className="absolute top-5 end-5 font-display text-5xl text-gold/20">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="text-[10px] tracking-[0.3em] text-gold font-display mb-2">
                {p.tag}
              </div>
              <h3
                className={`text-2xl font-bold text-primary mb-5 ${
                  isAr ? "font-arabic" : "font-display"
                }`}
              >
                {p.title}
              </h3>
              <ul
                className={`space-y-3 text-foreground/85 leading-relaxed ${
                  isAr ? "font-arabic text-base" : "text-sm"
                }`}
              >
                {p.items.map((it, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-gold shrink-0">✓</span>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 max-w-3xl mx-auto text-center space-y-3">
          <p
            className={`text-foreground/85 ${
              isAr ? "font-arabic text-lg" : ""
            }`}
          >
            {c.rule}
          </p>
          <p
            className={`text-sm text-foreground/60 italic ${
              isAr ? "font-arabic" : ""
            }`}
          >
            {c.hadith}
          </p>
        </div>
      </div>
    </section>
  );
}
