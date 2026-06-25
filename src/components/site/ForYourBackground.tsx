type Lang = "ar" | "en";

const CONTENT = {
  ar: {
    eyebrow: "خصّيصًا لك",
    title: "من أيّ خلفيّةٍ أنت؟",
    intro: "اختر ما يصفك — وسنُجيب على أسئلتك بصدق، من غير مجاملة.",
    cards: [
      {
        tag: "🕊️",
        title: "مسيحي",
        body: "نُحبّ عيسى عليه السلام. ونؤمن أنّه نبيٌّ عظيم، وُلد من عذراء، وسيعود في آخر الزمان. لكنّنا لا نعبده — لأنّ هو نفسه قال: «اعبدوا الله ربّي وربّكم».",
        cta: "صفحة خاصّة للمسيحيين",
        href: "/for-christians",
      },
      {
        tag: "🧪",
        title: "ملحد / لا أدري",
        body: "السؤال الأكبر: لماذا يوجد شيءٌ بدل لا شيء؟ الكونُ بدايتُه عُرفت علميًّا (الانفجار العظيم). والبداية تستلزم بادئًا غير مادّيّ — هذا ما يقوله العقل قبل الدين.",
        cta: "ستّة براهين عقليّة على وجود الله",
        href: "/for-atheists",
      },
      {
        tag: "🕉️",
        title: "هندوسي / بوذي",
        body: "في أعمق نصوصكم القديمة (الأوبانيشاد): «إلهٌ واحد، بلا صورة، بلا شريك» — وهذا بالضبط ما جاء به الإسلام. الفِطرة واحدة، والرسالة تكتمل.",
        cta: "ابدأ من التوحيد",
        href: "#allah",
      },
      {
        tag: "✡️",
        title: "يهودي",
        body: "نؤمن بموسى عليه السلام، وبالتوراة الأصليّة، وبأنبياء بني إسرائيل. محمدٌ ﷺ من نسل إسماعيل — أخي إسحاق — ووُصف في كتبكم باسم «المُحَمَّداني» (نشيد الأنشاد 5:16).",
        cta: "محمدٌ في الكتب السابقة",
        href: "#prophet",
      },
      {
        tag: "🌈",
        title: "لديّ أسئلة شخصيّة",
        body: "الإسلام لا يطلب منك أن تكون كاملًا قبل أن تدخل. ادخل بقلبك، ثم سِر خطوة خطوة. الله أرحم بك من والدتك. تواصل معنا سرّيًّا — بلا حكم، بلا فضيحة.",
        cta: "تحدّث معنا",
        href: "#live",
      },
      {
        tag: "🤝",
        title: "غير ذلك",
        body: "أيًّا كانت خلفيّتك — لاديني، روحاني، مهتمّ بالفلسفة، أو فقط فضولي — اسأل «البيّنة» (المساعد الذكي) في أيّ وقت، بأيّ لغة.",
        cta: "اسأل البيّنة",
        href: "#chat",
      },
    ],
  },
  en: {
    eyebrow: "MADE FOR YOU",
    title: "What's your background?",
    intro: "Pick what describes you — and we'll answer honestly, without sugar-coating.",
    cards: [
      {
        tag: "🕊️",
        title: "Christian",
        body: "We love Jesus (peace be upon him). We believe he was a great prophet, born of a virgin, and will return at the end of times. But we don't worship him — because he himself said: 'Worship God, my Lord and your Lord.'",
        cta: "A page just for Christians",
        href: "/for-christians",
      },
      {
        tag: "🧪",
        title: "Atheist / Agnostic",
        body: "The biggest question: why is there something rather than nothing? Science confirmed the universe had a beginning (Big Bang). A beginning demands a beginner that is not material — that's reason, before religion.",
        cta: "Six rational proofs for God",
        href: "/for-atheists",
      },
      {
        tag: "🕉️",
        title: "Hindu / Buddhist",
        body: "Your oldest scriptures (Upanishads) say: 'One God, without form, without partner' — exactly what Islam teaches. The inner compass is one; the message is now complete.",
        cta: "Start with Tawhid",
        href: "#allah",
      },
      {
        tag: "✡️",
        title: "Jewish",
        body: "We believe in Moses, the original Torah, and the prophets of Israel. Muhammad ﷺ descends from Ishmael — Isaac's brother — and is described in your scriptures (Song of Songs 5:16 — 'Muhammadim').",
        cta: "Muhammad in earlier books",
        href: "#prophet",
      },
      {
        tag: "🌈",
        title: "I have personal questions",
        body: "Islam doesn't ask you to be perfect before entering. Come with your heart, then walk step by step. God is more merciful to you than your mother. Reach us privately — no judgment, no exposure.",
        cta: "Talk to us",
        href: "#live",
      },
      {
        tag: "🤝",
        title: "Other / Just curious",
        body: "Whatever your background — secular, spiritual, philosophical, or simply curious — ask Al-Bayyinah (our AI companion) any time, in any language.",
        cta: "Ask Al-Bayyinah",
        href: "#chat",
      },
    ],
  },
} as const;

export function ForYourBackground({ lang = "ar" }: { lang?: Lang }) {
  const isAr = lang === "ar";
  const c = CONTENT[lang];
  return (
    <section
      id="for-you"
      dir={isAr ? "rtl" : "ltr"}
      className="py-24 md:py-32 px-6"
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
          <p className={`text-muted-foreground ${isAr ? "font-arabic text-lg" : ""}`}>
            {c.intro}
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {c.cards.map((card) => (
            <article
              key={card.title}
              className="group relative bg-card border border-border/60 rounded-2xl p-7 hover:border-gold/50 hover:shadow-elegant transition-all flex flex-col"
            >
              <div className="text-4xl mb-4">{card.tag}</div>
              <h3
                className={`text-xl font-bold text-primary mb-3 ${
                  isAr ? "font-arabic" : "font-display"
                }`}
              >
                {card.title}
              </h3>
              <p
                className={`text-foreground/80 leading-relaxed mb-5 flex-1 ${
                  isAr ? "font-arabic" : ""
                }`}
              >
                {card.body}
              </p>
              <a
                href={card.href}
                className={`inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold/80 transition ${
                  isAr ? "font-arabic" : ""
                }`}
              >
                {card.cta} {isAr ? "←" : "→"}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
