import { useEffect, useState } from "react";
import { withoutPausedLinks } from "@/lib/fundraising";
import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

/**
 * شريط تقدّم يوضّح مرحلة الزائر
 * (غير مسلم · مسلم جديد · مسلم متردّد · مسلم ممارس) ويوجّهه إلى خطوته التالية.
 * الاختيار يُحفَظ محليًّا فقط على جهاز الزائر.
 */

const KEY = "bayyinah.stage";

type StageId = "non-muslim" | "new-muslim" | "hesitant" | "practising";

type Stage = {
  id: StageId;
  ar: string;
  en: string;
  next: { ar: string; en: string; href: string }[];
};

export const STAGES: Stage[] = [
  {
    id: "non-muslim",
    ar: "غير مسلم — أستكشف",
    en: "Exploring Islam",
    next: [
      { ar: "الإسلام في ١٠ دقائق", en: "Islam in 10 minutes", href: "/islam-10" },
      { ar: "أسئلة وشُبهات", en: "Questions & objections", href: "/questions" },
      { ar: "استكشِف بهدوء", en: "Explore quietly", href: "/explore" },
    ],
  },
  {
    id: "new-muslim",
    ar: "مسلم جديد",
    en: "New Muslim",
    next: [
      { ar: "دليل المسلم الجديد", en: "New Muslim hub", href: "/new-muslim-hub" },
      { ar: "تعلَّم الصلاة", en: "Learn to pray", href: "/prayer" },
      { ar: "كيف أخبر أهلي؟", en: "Telling my family", href: "/tell-family" },
    ],
  },
  {
    id: "hesitant",
    ar: "مسلم متردّد أو مبتعد",
    en: "Hesitant or distant",
    next: [
      { ar: "عودة إلى الله", en: "Return to Allah", href: "/return-to-allah" },
      { ar: "بوّابة التأمل", en: "Reflection portal", href: "/reflect" },
      { ar: "برنامج «أثبت»", en: "Steadfast programme", href: "/steadfast" },
    ],
  },
  {
    id: "practising",
    ar: "مسلم ممارس",
    en: "Practising Muslim",
    next: [
      { ar: "دليل الداعية", en: "Dawah playbook", href: "/playbook" },
      { ar: "أهدِ صندوق المسلم الجديد", en: "Gift a New Muslim box", href: "/gift-send" },
      ...withoutPausedLinks([{ ar: "وقف وصدقة جارية", en: "Waqf & ongoing charity", href: "/waqf" }]),
    ],
  },
];

export function StageProgress({ lang = "ar" }: { lang?: "ar" | "en" }) {
  const isAr = lang === "ar";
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
      dir={isAr ? "rtl" : "ltr"}
      aria-label={isAr ? "مرحلتك الآن" : "Your stage"}
      className={`px-6 py-12 border-b border-border/50 bg-secondary/10 ${isAr ? "font-arabic" : ""}`}
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-6">
          <div className="text-xs tracking-[0.3em] text-gold uppercase mb-2">
            {isAr ? "مرحلتك الآن" : "Your stage"}
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">
            {isAr ? "أين أنت في الطريق؟" : "Where are you on the path?"}
          </h2>
          <p className="text-sm text-muted-foreground mt-2">
            {isAr
              ? "اختر مرحلتك، ونعرض لك الخطوة التالية مباشرةً — بلا تسجيل، ويبقى الاختيار على جهازك."
              : "Pick your stage and we show the next step — no sign-up, the choice stays on your device."}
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
                    <span className="text-sm font-semibold text-foreground">{isAr ? s.ar : s.en}</span>
                  </div>
                  <span className="text-[11px] text-muted-foreground" dir={isAr ? "ltr" : "rtl"}>
                    {isAr ? s.en : s.ar}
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
              {isAr ? "خطوتك التالية بصفتك " : "Your next step as "}
              <span className="text-gold font-semibold">{isAr ? active.ar : active.en}</span>:
            </p>
            <div className="flex flex-wrap gap-2">
              {active.next.map((n) => (
                <Link
                  key={n.href}
                  to={n.href}
                  className="rounded-full border border-gold/50 text-gold px-4 py-2 text-sm hover:bg-gold/10 transition"
                >
                  {isAr ? n.ar : n.en}
                </Link>
              ))}
            </div>
            <Link to="/paths" className="inline-block mt-4 text-xs text-muted-foreground hover:text-gold underline">
              {isAr ? "شاهد لوحة المسارات كاملة ←" : "See the full path board →"}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
