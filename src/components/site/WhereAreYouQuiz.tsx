import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { X, Compass } from "lucide-react";

// اختبار قصير عند الدخول: ثلاثة أسئلة تحدّد مسار الزائر وتنقله للصفحة المناسبة.
const SEEN_KEY = "bayyinah-entry-quiz-seen";
const PATH_KEY = "bayyinah-entry-quiz-path";

type Answer = { label: string; hint?: string; value: string };

const QUESTIONS: { q: string; sub?: string; answers: Answer[] }[] = [
  {
    q: "ما علاقتك بالإسلام اليوم؟",
    answers: [
      { label: "لستُ مسلمًا وأتعرّف عليه", value: "non_muslim" },
      { label: "مسلم أسلمتُ حديثًا", value: "new_muslim" },
      { label: "مسلم أريد أن أعود/أثبت", value: "muslim" },
    ],
  },
  {
    q: "ما الذي يشغلك أكثر الآن؟",
    answers: [
      { label: "عندي أسئلة واعتراضات", value: "questions" },
      { label: "أريد بدايةً عمليّة واضحة", value: "practice" },
      { label: "أريد دراسةً منظّمة بالأدلّة", value: "study" },
    ],
  },
  {
    q: "كم من الوقت تملك الآن؟",
    answers: [
      { label: "دقائق معدودة", value: "short" },
      { label: "نصف ساعة أو أكثر", value: "long" },
    ],
  },
];

function decide(a: string[]): { path: string; label: string } {
  const [who, need, time] = a;
  if (time === "short" && who === "non_muslim") {
    return { path: "/islam-10", label: "الإسلام في ١٠ دقائق" };
  }
  if (who === "new_muslim") {
    return need === "study"
      ? { path: "/learning-path", label: "مسار التعلّم" }
      : { path: "/new-muslim-hub", label: "دليل المسلم الجديد" };
  }
  if (who === "muslim") {
    return need === "practice"
      ? { path: "/steadfast", label: "برنامج الثبات" }
      : { path: "/return-to-allah", label: "العودة إلى الله" };
  }
  if (need === "questions") return { path: "/questions", label: "أسئلة واعتراضات" };
  if (need === "study") return { path: "/learning-path", label: "مسار التعلّم" };
  return { path: "/explore", label: "اكتشف الإسلام" };
}

export function WhereAreYouQuiz() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(SEEN_KEY)) {
        const t = setTimeout(() => setOpen(true), 1200);
        return () => clearTimeout(t);
      }
    } catch {
      /* storage unavailable */
    }
    return undefined;
  }, []);

  function close() {
    setOpen(false);
    try {
      window.localStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
  }

  function pick(value: string) {
    const next = [...answers.slice(0, step), value];
    setAnswers(next);
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
      return;
    }
    const result = decide(next);
    try {
      window.localStorage.setItem(SEEN_KEY, "1");
      window.localStorage.setItem(PATH_KEY, result.path);
    } catch {
      /* ignore */
    }
    setOpen(false);
    navigate({ to: result.path });
  }

  if (!open) return null;
  const current = QUESTIONS[step];

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-background/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="أين أنت الآن؟"
    >
      <div className="w-full max-w-lg rounded-3xl border border-gold/40 bg-card p-6 md:p-8 shadow-elegant">
        <div className="flex items-start gap-3 mb-5">
          <div className="w-11 h-11 rounded-2xl bg-gold-gradient flex items-center justify-center shrink-0">
            <Compass className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <h2 className="font-arabic text-2xl font-bold text-primary">أين أنت الآن؟</h2>
            <p className="font-arabic text-sm text-muted-foreground">
              ثلاثة أسئلة سريعة — ونأخذك للصفحة المناسبة لك.
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="إغلاق"
            className="text-muted-foreground hover:text-gold"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="h-1.5 rounded-full bg-muted overflow-hidden mb-5">
          <div
            className="h-full bg-gold transition-all duration-300"
            style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
          />
        </div>

        <h3 className="font-arabic text-lg font-bold text-primary mb-4">{current.q}</h3>
        <ul className="space-y-2.5">
          {current.answers.map((a) => (
            <li key={a.value}>
              <button
                type="button"
                onClick={() => pick(a.value)}
                className="w-full text-right rounded-2xl border border-border/60 bg-background p-4 font-arabic text-primary hover:border-gold hover:bg-gold/10 transition-all"
              >
                {a.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={close}
          className="mt-5 w-full text-center font-arabic text-sm text-muted-foreground hover:text-gold"
        >
          تخطّي — سأتصفّح بنفسي
        </button>
      </div>
    </div>
  );
}
