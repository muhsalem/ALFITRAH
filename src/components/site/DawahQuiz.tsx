import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";

type Choice = { id: string; label: string; hint?: string };
type Step = { key: string; title: string; sub?: string; choices: Choice[] };

const STEPS: Step[] = [
  {
    key: "background",
    title: "ما خلفيتك الحاليّة؟",
    sub: "لا يوجد جوابٌ خاطئ — هذا فقط ليُناسبك المسار.",
    choices: [
      { id: "christian", label: "مسيحي" },
      { id: "atheist", label: "ملحد / لا ديني" },
      { id: "jewish", label: "يهودي" },
      { id: "eastern", label: "هندوسي / بوذي" },
      { id: "other", label: "أخرى / أبحث فقط" },
    ],
  },
  {
    key: "blocker",
    title: "ما أكبر ما يمنعك الآن؟",
    choices: [
      { id: "god", label: "لستُ متيقّنًا من وجود الله" },
      { id: "quran", label: "هل القرآن حقًّا من عند الله؟" },
      { id: "image", label: "صورة المسلمين والإرهاب والعنف" },
      { id: "women", label: "وضع المرأة والشريعة" },
      { id: "family", label: "أخاف من ردّ فعل أهلي" },
      { id: "practice", label: "أخاف ألّا أستطيع الالتزام" },
    ],
  },
  {
    key: "readiness",
    title: "أين أنت اليوم؟",
    choices: [
      { id: "explore", label: "أستكشف فقط، بلا ضغط" },
      { id: "convinced", label: "مقتنعٌ عقلًا، لكنّي متردّد" },
      { id: "ready", label: "مستعدّ لأُسلم الآن" },
    ],
  },
];

const BACKGROUND_LINK: Record<string, { to: string; label: string }> = {
  christian: { to: "/for-christians", label: "عيسى عليه السلام في الإسلام — للمسيحيّين" },
  atheist: { to: "/for-atheists", label: "حوارٌ هادئ مع الإلحاد" },
  jewish: { to: "/judaism-islam", label: "اليهوديّة والإسلام — ما المشترك؟" },
  eastern: { to: "/hinduism-islam", label: "الهندوسيّة/البوذيّة والإسلام" },
  other: { to: "/explore", label: "استكشف الإسلام من مصدره" },
};

const BLOCKER_LINK: Record<string, { to: string; label: string }> = {
  god: { to: "/atheism-response", label: "هل يوجد إله؟ — أدلّة عقليّة" },
  quran: { to: "/science-quran", label: "القرآن: إعجازٌ وحفظٌ ومصدر" },
  image: { to: "/terrorism-islam", label: "الإرهاب والإسلام — الحقيقة" },
  women: { to: "/women-in-islam", label: "المرأة في الإسلام" },
  family: { to: "/questions", label: "مخاوفك قبل الشهادة — إجابات صادقة" },
  practice: { to: "/new-muslim-hub", label: "الالتزام خطوةً خطوة — دليل المبتدئ" },
};

const READINESS_PLAN: Record<string, string[]> = {
  explore: [
    "استمع إلى سورة الفاتحة بترجمة لغتك (٣ دقائق).",
    "اقرأ صفحة الشبهة التي تخصّك أدناه — بلا استعجال.",
    "دوّن سؤالًا واحدًا يقلقك، وأرسله لنا؛ نجيب بصدق بلا ضغط.",
  ],
  convinced: [
    "راجع «أسئلة وشُبهات» وأغلق آخر سؤالٍ في ذهنك.",
    "اطلب مرافقًا (Buddy) يتحدّث لغتك — محادثة خاصّة تمامًا.",
    "حدّد موعدًا لنفسك: متى ستنطق الشهادة؟ التردّد الطويل ليس حياديًّا.",
  ],
  ready: [
    "اقرأ الشهادة بصدق: «أشهد أن لا إله إلا الله، وأشهد أنّ محمدًا رسول الله».",
    "لا تحتاج شاهدًا ولا مكانًا ولا لغةً عربيّة — النيّة والقلب يكفيان.",
    "بعدها مباشرة: الغُسل، ثم تعلّم الصلاة من دليل الصلاة، ثم برنامج ٤٠ يومًا.",
  ],
};

export function DawahQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const done = step >= STEPS.length;

  const result = useMemo(() => {
    if (!done) return null;
    return {
      background: BACKGROUND_LINK[answers.background] ?? BACKGROUND_LINK.other,
      blocker: BLOCKER_LINK[answers.blocker] ?? BLOCKER_LINK.family,
      plan: READINESS_PLAN[answers.readiness] ?? READINESS_PLAN.explore,
      ready: answers.readiness === "ready",
    };
  }, [done, answers]);

  const pick = (key: string, id: string) => {
    setAnswers((a) => ({ ...a, [key]: id }));
    setStep((s) => s + 1);
  };

  return (
    <section id="dawah-quiz" dir="rtl" className="py-24 md:py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
            GUIDED QUESTIONS
          </div>
          <h2 className="font-arabic text-3xl md:text-5xl font-bold text-primary mb-4 text-balance">
            ثلاثة أسئلة… ومسارٌ يخصّك أنت
          </h2>
          <p className="font-arabic text-foreground/75 leading-loose max-w-2xl mx-auto">
            لا نجمع بياناتك، ولا نُرسل لك شيئًا. أجب بصراحة، وسنُرشدك خطوةً بخطوة إلى ما يناسب حالك.
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <div className="rounded-3xl border border-border/60 bg-background p-6 md:p-10">
          {!done && (
            <>
              <div className="flex items-center gap-2 mb-6">
                {STEPS.map((s, i) => (
                  <div
                    key={s.key}
                    className={`h-1.5 flex-1 rounded-full ${
                      i <= step ? "bg-gold-gradient" : "bg-secondary"
                    }`}
                  />
                ))}
              </div>
              <div className="font-arabic text-sm text-muted-foreground mb-2">
                السؤال {step + 1} من {STEPS.length}
              </div>
              <h3 className="font-arabic text-2xl md:text-3xl font-bold text-primary mb-2">
                {STEPS[step].title}
              </h3>
              {STEPS[step].sub && (
                <p className="font-arabic text-foreground/70 mb-6">{STEPS[step].sub}</p>
              )}
              <div className="grid sm:grid-cols-2 gap-3 mt-4">
                {STEPS[step].choices.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => pick(STEPS[step].key, c.id)}
                    className="text-right font-arabic px-5 py-4 rounded-2xl border border-border/70 hover:border-gold/60 hover:bg-secondary/50 transition text-foreground"
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="mt-6 font-arabic text-sm text-muted-foreground hover:text-gold transition"
                >
                  → رجوع
                </button>
              )}
            </>
          )}

          {done && result && (
            <div>
              <h3 className="font-arabic text-2xl md:text-3xl font-bold text-primary mb-6">
                خطواتك التالية — بالترتيب
              </h3>
              <ol className="space-y-4 mb-8">
                {result.plan.map((p, i) => (
                  <li key={p} className="flex gap-4 items-start">
                    <span className="shrink-0 w-8 h-8 rounded-full bg-gold-gradient text-white font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span className="font-arabic text-foreground/85 leading-loose">{p}</span>
                  </li>
                ))}
              </ol>

              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                <Link
                  to={result.background.to}
                  className="font-arabic rounded-2xl border border-border/70 p-5 hover:border-gold/60 transition"
                >
                  <div className="text-xs text-gold mb-1">حسب خلفيتك</div>
                  <div className="font-bold text-primary">{result.background.label}</div>
                </Link>
                <Link
                  to={result.blocker.to}
                  className="font-arabic rounded-2xl border border-border/70 p-5 hover:border-gold/60 transition"
                >
                  <div className="text-xs text-gold mb-1">حسب سؤالك</div>
                  <div className="font-bold text-primary">{result.blocker.label}</div>
                </Link>
              </div>

              <div className="flex flex-wrap gap-3">
                {result.ready ? (
                  <>
                    <a
                      href="#shahada"
                      className="font-arabic inline-flex px-7 py-3.5 rounded-full bg-gold-gradient text-white font-bold hover:shadow-glow transition"
                    >
                      أريد أن أُسلم الآن ←
                    </a>
                    <Link
                      to="/new-muslim-hub"
                      className="font-arabic inline-flex px-7 py-3.5 rounded-full border border-border/80 hover:border-gold/60 hover:text-gold transition"
                    >
                      دليل المسلم الجديد
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      to="/buddy-match"
                      className="font-arabic inline-flex px-7 py-3.5 rounded-full bg-gold-gradient text-white font-bold hover:shadow-glow transition"
                    >
                      اطلب مرافقًا يجيبك سرًّا ←
                    </Link>
                    <Link
                      to="/contact"
                      className="font-arabic inline-flex px-7 py-3.5 rounded-full border border-border/80 hover:border-gold/60 hover:text-gold transition"
                    >
                      أرسل سؤالك الخاص
                    </Link>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setStep(0);
                  }}
                  className="font-arabic inline-flex px-7 py-3.5 rounded-full text-muted-foreground hover:text-gold transition"
                >
                  ابدأ من جديد
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
