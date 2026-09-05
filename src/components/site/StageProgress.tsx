import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

/**
 * شريط تقدّم على الصفحة الرئيسيّة يوضّح مرحلة الزائر
 * (غير مسلم · مسلم جديد · مسلم متردّد · مسلم ممارس) ويوجّهه إلى خطوته التالية.
 * الاختيار يُحفَظ محليًّا فقط على جهاز الزائر.
 */

const KEY = "bayyinah.stage";

type StageId = "non-muslim" | "new-muslim" | "hesitant" | "practising";

type Stage = {
  id: StageId;
  ar: string;
  en: string;
  next: { ar: string; href: string }[];
};

const STAGES: Stage[] = [
  {
    id: "non-muslim",
    ar: "غير مسلم — أستكشف",
    en: "Exploring Islam",
    next: [
      { ar: "الإسلام في ١٠ دقائق", href: "/islam-10" },
      { ar: "أسئلة وشُبهات", href: "/questions" },
      { ar: "تحدَّث إلى مرافق", href: "/companions" },
    ],
  },
  {
    id: "new-muslim",
    ar: "مسلم جديد",
    en: "New Muslim",
    next: [
      { ar: "دليل المسلم الجديد", href: "/new-muslim-hub" },
      { ar: "تعلَّم الصلاة", href: "/prayer" },
      { ar: "كيف أخبر أهلي؟", href: "/tell-family" },
    ],
  },
  {
    id: "hesitant",
    ar: "مسلم متردّد أو مبتعد",
    en: "Hesitant or distant",
    next: [
      { ar: "عودة إلى الله", href: "/return-to-allah" },
      { ar: "بوّابة التأمل", href: "/reflect" },
      { ar: "برنامج «أثبت»", href: "/steadfast" },
    ],
  },
  {
    id: "practising",
    ar: "مسلم ممارس",
    en: "Practising Muslim",
    next: [
      { ar: "دليل الداعية", href: "/playbook" },
      { ar: "أهدِ صندوق المسلم الجديد", href: "/gift-send" },
      { ar: "وقف وصدقة جارية", href: "/waqf" },
    ],
  },
];

export function StageProgress() {
  const [stage, setStage] = useState<StageId | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(KEY) as StageId | null;
    if (saved && STAGES.some((s) => s.id === saved)) setStage(saved);
  }, []);

  function choose(id: StageId) {
    setStage(id);
    try {
      localStorage.setItem(KEY, id);
    } catch {
      /* التخزين المحليّ قد يكون معطّلًا */
    }
  }

  const activeIndex = STAGES.findIndex((s) => s.id === stage);
  const active = activeIndex >= 0 ? STAGES[activeIndex] : null;

  return (
    <section
      dir="rtl"
      aria-label="مرحلتك الآن"
      className="px-6 py-12 border-b border-border/50 bg-secondary/10 font-arabic"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-6">
          <div className="text-xs tracking-[0.3em] text-gold uppercase mb-2">مرحلتك الآن</div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">
            أين أنت في الطريق؟
          </h2>
          <p className="text-sm text-muted-foreground mt-2">
            اختر مرحلتك، ونعرض لك الخطوة التالية مباشرةً — بلا تسجيل، ويبقى الاختيار على جهازك.
          </p>
        </div>

        <ol className="grid grid-cols-2 md:grid-cols-4 gap-3" role="list">
          {STAGES.map((s, i) => {
            const isActive = s.id === stage;
            const isDone = activeIndex >= 0 && i < activeIndex;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => choose(s.id)}
                  aria-pressed={isActive}
                  className={`w-full text-start rounded-xl border p-4 transition ${
                    isActive
                      ? "border-gold bg-gold/10"
                      : isDone
                        ? "border-gold/40 bg-card/50"
                        : "border-border/60 bg-card/40 hover:border-gold/50"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`w-6 h-6 shrink-0 rounded-full grid place-items-center text-xs ${
                        isActive || isDone ? "bg-gold-gradient text-white" : "border border-border/60 text-muted-foreground"
                      }`}
                    >
                      {isDone ? <Check className="w-3.5 h-3.5" /> : i + 1}
                    </span>
                    <span className="text-sm font-semibold text-foreground">{s.ar}</span>
                  </div>
                  <span className="text-[11px] text-muted-foreground" dir="ltr">
                    {s.en}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-4 h-1.5 rounded-full bg-border/50 overflow-hidden" aria-hidden="true">
          <div
            className="h-full bg-gold-gradient transition-all duration-500"
            style={{ width: `${activeIndex >= 0 ? ((activeIndex + 1) / STAGES.length) * 100 : 0}%` }}
          />
        </div>

        {active && (
          <div className="mt-6 rounded-2xl border border-gold/40 bg-card/70 p-5">
            <p className="text-sm text-foreground/80 mb-3">
              خطوتك التالية بصفتك <span className="text-gold font-semibold">{active.ar}</span>:
            </p>
            <div className="flex flex-wrap gap-2">
              {active.next.map((n) => (
                <Link
                  key={n.href}
                  to={n.href}
                  className="rounded-full border border-gold/50 text-gold px-4 py-2 text-sm hover:bg-gold/10 transition"
                >
                  {n.ar}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
