import { Link } from "@tanstack/react-router";

// «أين أنت الآن؟» — the single entry point that replaces guesswork with a
// self-declared state. Each state maps to an existing path on the platform,
// so nothing here duplicates the hubs; it only routes to them.
const ALL_STATES = [
  {
    to: "/explore",
    emoji: "🌱",
    title: "أريد أن أتعرّف على الإسلام",
    body: "تبدأ من الصفر — من هو الله؟ ما الإسلام؟ بلغةٍ بسيطة.",
    en: "New to Islam",
  },
  {
    to: "/questions",
    emoji: "❓",
    title: "لديّ أسئلة عن الإسلام",
    body: "أسئلة واعتراضات صادقة، وأجوبة بلا مواعظ ولا تهرّب.",
    en: "I have questions",
  },
  {
    to: "/learning-path",
    emoji: "🔎",
    title: "أبحث عن الحقيقة",
    body: "دراسة منظّمة بالأدلّة والمصادر، خطوةً خطوة.",
    en: "Seeking the truth",
  },
  {
    to: "/ask",
    emoji: "🤍",
    title: "أفكّر في اعتناق الإسلام",
    body: "ما قبل الشهادة: المخاوف، الأسرة، والخطوة التالية.",
    en: "Considering Islam",
  },
  {
    to: "/new-muslim-hub",
    emoji: "☪️",
    title: "أسلمتُ حديثًا",
    body: "الوضوء، الصلاة، وبرنامج الأيّام الأولى.",
    en: "New Muslim",
  },
  {
    to: "/return-to-allah",
    emoji: "↩️",
    title: "أريد العودة إلى الله",
    body: "بابٌ لا يُغلق. خطوة واحدة تكفي اليوم.",
    en: "Returning to God",
  },
  {
    to: "/steadfast",
    emoji: "🌿",
    title: "أريد أن أثبت",
    body: "بناء حياة إيمانيّة مستقرّة: صلاة، قرآن، عادات، صحبة.",
    en: "Staying steadfast",
  },
];

const STATES = ALL_STATES.filter((state) => ["/explore", "/questions", "/new-muslim-hub"].includes(state.to));

export function WhereAreYou() {
  return (
    <section
      id="paths"
      dir="rtl"
      className="py-20 md:py-28 px-6 border-y border-border/50 bg-secondary/20"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
            WHERE ARE YOU NOW?
          </div>
          <h2 className="font-arabic text-4xl md:text-5xl font-bold text-primary mb-3 text-balance">
            أين أنت الآن؟
          </h2>
          <p className="font-arabic text-muted-foreground max-w-2xl mx-auto leading-loose">
            اختر ما يصفك اليوم — ونمشي معك من حيث أنت، لا من حيث نريد.
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {STATES.map((s) => (
            <li key={s.to}>
              <Link
                to={s.to}
                className="group h-full flex flex-col rounded-lg border border-border/60 bg-card p-6 hover:border-gold/60 hover:shadow-elegant transition-all duration-500"
              >
                <span className="text-3xl mb-3" aria-hidden="true">
                  {s.emoji}
                </span>
                <h3 className="font-arabic text-xl font-bold text-primary mb-2">
                  {s.title}
                </h3>
                <p className="font-arabic text-sm leading-loose text-foreground/75 flex-1">
                  {s.body}
                </p>
                <span
                  className="mt-4 text-[11px] tracking-[0.2em] uppercase text-muted-foreground"
                  dir="ltr"
                >
                  {s.en}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="text-center mt-10">
          <Link
            to="/islam-10"
            className="inline-block px-7 py-3.5 rounded-full bg-gold-gradient text-primary font-semibold font-arabic hover:shadow-glow transition-all hover:scale-[1.02]"
          >
            لستُ متأكّدًا — أعطني الإسلام في ١٠ دقائق
          </Link>
        </div>
      </div>
    </section>
  );
}
