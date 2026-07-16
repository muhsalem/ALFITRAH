import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Search, HelpCircle, Heart, Sparkles, Eye, X, Wand2, Loader2 } from "lucide-react";
import { classifyVisitor } from "@/lib/persona-classify.functions";

export type Persona =
  | "all"
  | "curious"
  | "seeker"
  | "doubts"
  | "convinced"
  | "new-muslim";

type Lang = "ar" | "en";
const STORAGE_KEY = "noor-persona";

type Ctx = {
  persona: Persona;
  setPersona: (p: Persona) => void;
  openGate: () => void;
};

const PersonaCtx = createContext<Ctx | null>(null);

export function usePersona() {
  const c = useContext(PersonaCtx);
  if (!c) throw new Error("usePersona must be used inside <PersonaProvider>");
  return c;
}

export function PersonaProvider({
  children,
  lang = "ar",
}: {
  children: ReactNode;
  lang?: Lang;
}) {
  const [persona, setPersonaState] = useState<Persona>("all");
  const [gateOpen, setGateOpen] = useState(false);
  const [bootstrapped, setBootstrapped] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Persona | null;
      if (saved) {
        setPersonaState(saved);
      } else {
        setGateOpen(true);
      }
    } catch {
      // ignore
    } finally {
      setBootstrapped(true);
    }
  }, []);

  function setPersona(p: Persona) {
    setPersonaState(p);
    try {
      localStorage.setItem(STORAGE_KEY, p);
    } catch {}
    setGateOpen(false);
  }

  return (
    <PersonaCtx.Provider
      value={{ persona, setPersona, openGate: () => setGateOpen(true) }}
    >
      {children}
      {bootstrapped && gateOpen && (
        <PersonaGateModal
          lang={lang}
          onClose={() => setGateOpen(false)}
          onSelect={setPersona}
        />
      )}
    </PersonaCtx.Provider>
  );
}

/** Renders children only if current persona matches OR persona is "all". */
export function PersonaOnly({
  show,
  children,
}: {
  show: Persona[];
  children: ReactNode;
}) {
  const { persona } = usePersona();
  if (persona === "all" || show.includes(persona)) return <>{children}</>;
  return null;
}

const COPY = {
  ar: {
    title: "قبل أن نبدأ — من أنت؟",
    subtitle:
      "اختر ما يصفك الآن، وسنعرض لك ما يناسبك. تستطيع التغيير في أيّ وقت.",
    skip: "أرني كلّ شيء",
    close: "إغلاق",
    note: "إجابتك تُحفظ في متصفّحك فقط — لا تسجيل، لا متابعة.",
    switcher: "غيّر مسارك",
    switcherTitle: "أيّ مسار يناسبك؟",
    options: [
      {
        id: "curious" as Persona,
        icon: Eye,
        title: "فضوليّ فقط",
        desc: "أريد أن أفهم ما هو الإسلام — بدون التزام.",
      },
      {
        id: "seeker" as Persona,
        icon: Search,
        title: "باحث عن الحقيقة",
        desc: "أبحث بصدق عن الدين الصحيح وأقارن.",
      },
      {
        id: "doubts" as Persona,
        icon: HelpCircle,
        title: "لديّ شبهات",
        desc: "سمعتُ أشياء عن الإسلام تحتاج إجابات.",
      },
      {
        id: "convinced" as Persona,
        icon: Heart,
        title: "مقتنع — لكن أخاف الخطوة",
        desc: "أريد أن أُسلم لكن لديّ مخاوف عمليّة.",
      },
      {
        id: "new-muslim" as Persona,
        icon: Sparkles,
        title: "أسلمتُ حديثًا",
        desc: "أريد أن أتعلّم الصلاة والقرآن والأساسيّات.",
      },
    ],
  },
  en: {
    title: "Before we begin — who are you?",
    subtitle:
      "Choose what describes you now. We'll show you what fits. You can change anytime.",
    skip: "Show me everything",
    close: "Close",
    note: "Your answer stays in your browser only — no sign-up, no tracking.",
    switcher: "Change your path",
    switcherTitle: "Which path fits you?",
    options: [
      {
        id: "curious" as Persona,
        icon: Eye,
        title: "Just curious",
        desc: "I want to understand Islam — no commitment.",
      },
      {
        id: "seeker" as Persona,
        icon: Search,
        title: "Seeker of truth",
        desc: "I'm honestly searching and comparing.",
      },
      {
        id: "doubts" as Persona,
        icon: HelpCircle,
        title: "I have doubts",
        desc: "I've heard things about Islam I need answered.",
      },
      {
        id: "convinced" as Persona,
        icon: Heart,
        title: "Convinced — but afraid",
        desc: "I want to convert but have real-world fears.",
      },
      {
        id: "new-muslim" as Persona,
        icon: Sparkles,
        title: "New Muslim",
        desc: "I want to learn prayer, Qur'an, and the basics.",
      },
    ],
  },
} as const;

function PersonaGateModal({
  lang,
  onClose,
  onSelect,
}: {
  lang: Lang;
  onClose: () => void;
  onSelect: (p: Persona) => void;
}) {
  const c = COPY[lang];
  const isAr = lang === "ar";
  const [aiText, setAiText] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<{
    persona: Persona;
    reason: string;
    confidence: number;
  } | null>(null);

  const aiCopy = isAr
    ? {
        title: "أو اكتب بكلماتك — سنختار المسار لك",
        placeholder:
          "مثال: أنا مسيحي وأشعر أنّ هناك حقًّا لكن أخاف من ردّ فعل عائلتي…",
        button: "حلّل حالتي",
        loading: "جارٍ التحليل…",
        suggest: "المسار المقترح لك:",
        accept: "ابدأ هذا المسار",
        redo: "غيّر النص وأعد التحليل",
        error: "تعذّر التحليل. اختر يدويًا من الأعلى.",
        short: "اكتب جملة أوضح (٢+ أحرف).",
      }
    : {
        title: "Or describe yourself — we'll pick the path",
        placeholder:
          "Example: I'm a Christian and feel there's truth here but I'm scared of my family…",
        button: "Analyze me",
        loading: "Analyzing…",
        suggest: "Suggested path for you:",
        accept: "Start this path",
        redo: "Edit and re-analyze",
        error: "Analysis failed. Please pick manually above.",
        short: "Write a clearer sentence (2+ chars).",
      };

  async function runClassify() {
    const text = aiText.trim();
    if (text.length < 2) {
      setAiError(aiCopy.short);
      return;
    }
    setAiError(null);
    setAiLoading(true);
    try {
      const res = await classifyVisitor({ data: { text, lang } });
      setAiResult(res);
    } catch {
      setAiError(aiCopy.error);
    } finally {
      setAiLoading(false);
    }
  }

  const suggestedLabel =
    aiResult && c.options.find((o) => o.id === aiResult.persona)?.title;


  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="persona-gate-title"
      dir={isAr ? "rtl" : "ltr"}
      className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-8 bg-background/85 backdrop-blur-md overflow-y-auto"
    >
      <div className="relative w-full max-w-3xl bg-card border border-gold/30 rounded-3xl shadow-elegant p-6 md:p-10 my-auto">
        <button
          onClick={onClose}
          aria-label={c.close}
          className="absolute top-4 end-4 w-9 h-9 rounded-full border border-border/60 flex items-center justify-center hover:border-gold/60 hover:text-gold transition"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-8">
          <div className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-3">
            AL-BAYYINAH · البيّنة
          </div>
          <h2
            id="persona-gate-title"
            className={`text-2xl md:text-4xl font-bold text-primary mb-3 text-balance ${
              isAr ? "font-arabic" : "font-display"
            }`}
          >
            {c.title}
          </h2>
          <p
            className={`text-foreground/70 max-w-xl mx-auto ${
              isAr ? "font-arabic text-base" : "text-sm"
            }`}
          >
            {c.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 mb-6">
          {c.options.map((o) => {
            const Icon = o.icon;
            return (
              <button
                key={o.id}
                onClick={() => onSelect(o.id)}
                className="group text-start p-5 rounded-2xl border border-border/60 bg-background hover:border-gold/60 hover:shadow-elegant transition-all"
              >
                <div className="flex items-start gap-3">
                  <span className="shrink-0 w-10 h-10 rounded-xl bg-gold-gradient/20 border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold-gradient group-hover:text-primary transition">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <h3
                      className={`text-base font-bold text-primary mb-1 ${
                        isAr ? "font-arabic" : "font-display"
                      }`}
                    >
                      {o.title}
                    </h3>
                    <p
                      className={`text-xs text-foreground/70 leading-relaxed ${
                        isAr ? "font-arabic" : ""
                      }`}
                    >
                      {o.desc}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mb-6 p-4 md:p-5 rounded-2xl border border-gold/30 bg-gold-gradient/5">
          <div className={`flex items-center gap-2 mb-3 ${isAr ? "font-arabic" : ""}`}>
            <Wand2 className="w-4 h-4 text-gold" />
            <h3 className="text-sm md:text-base font-bold text-primary">
              {aiCopy.title}
            </h3>
          </div>
          <textarea
            value={aiText}
            onChange={(e) => {
              setAiText(e.target.value);
              if (aiResult) setAiResult(null);
              if (aiError) setAiError(null);
            }}
            placeholder={aiCopy.placeholder}
            rows={3}
            maxLength={600}
            dir={isAr ? "rtl" : "ltr"}
            className={`w-full resize-none rounded-xl border border-border/60 bg-background/70 p-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-gold/60 ${
              isAr ? "font-arabic" : ""
            }`}
          />
          {aiError && (
            <p className={`mt-2 text-xs text-destructive ${isAr ? "font-arabic" : ""}`}>
              {aiError}
            </p>
          )}
          {!aiResult && (
            <button
              onClick={runClassify}
              disabled={aiLoading}
              className={`mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-gradient text-white text-sm font-bold shadow-glow hover:shadow-elegant transition disabled:opacity-60 ${
                isAr ? "font-arabic" : ""
              }`}
            >
              {aiLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {aiCopy.loading}
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  {aiCopy.button}
                </>
              )}
            </button>
          )}
          {aiResult && suggestedLabel && (
            <div className="mt-3 p-3 rounded-xl bg-background border border-gold/40">
              <p className={`text-xs text-muted-foreground mb-1 ${isAr ? "font-arabic" : ""}`}>
                {aiCopy.suggest}
              </p>
              <p className={`text-base font-bold text-primary mb-1 ${isAr ? "font-arabic font-display" : "font-display"}`}>
                {suggestedLabel}
                <span className="ms-2 text-[10px] font-normal text-muted-foreground">
                  {Math.round(aiResult.confidence * 100)}%
                </span>
              </p>
              {aiResult.reason && (
                <p className={`text-xs text-foreground/70 mb-3 ${isAr ? "font-arabic" : ""}`}>
                  {aiResult.reason}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => onSelect(aiResult.persona)}
                  className={`px-4 py-2 rounded-full bg-gold-gradient text-white text-xs font-bold shadow-glow hover:shadow-elegant transition ${
                    isAr ? "font-arabic" : ""
                  }`}
                >
                  {aiCopy.accept} →
                </button>
                <button
                  onClick={() => setAiResult(null)}
                  className={`px-4 py-2 rounded-full border border-border/60 text-xs font-semibold hover:border-gold/60 hover:text-gold transition ${
                    isAr ? "font-arabic" : ""
                  }`}
                >
                  {aiCopy.redo}
                </button>
              </div>
            </div>
          )}
        </div>



        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-border/40">
          <p
            className={`text-xs text-muted-foreground ${
              isAr ? "font-arabic" : ""
            }`}
          >
            {c.note}
          </p>
          <button
            onClick={() => onSelect("all")}
            className={`text-xs font-semibold px-4 py-2 rounded-full border border-border/60 hover:border-gold/60 hover:text-gold transition ${
              isAr ? "font-arabic" : ""
            }`}
          >
            {c.skip} →
          </button>
        </div>
      </div>
    </div>
  );
}

export function PersonaSwitcher({ lang = "ar" }: { lang?: Lang }) {
  const c = COPY[lang];
  const { persona, openGate } = usePersona();
  const isAr = lang === "ar";

  const current =
    persona === "all"
      ? isAr
        ? "كلّ المحتوى"
        : "All content"
      : c.options.find((o) => o.id === persona)?.title ?? "";

  return (
    <div
      className="sticky top-16 z-30 border-b border-gold/30 bg-gradient-to-r from-gold/15 via-background/90 to-gold/15 backdrop-blur-xl shadow-sm"
      dir={isAr ? "rtl" : "ltr"}
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <div
          className={`flex items-center gap-2 text-sm min-w-0 ${
            isAr ? "font-arabic" : ""
          }`}
        >
          <span className="inline-flex w-2.5 h-2.5 rounded-full bg-gold animate-pulse shrink-0" />
          <span className="text-muted-foreground hidden sm:inline">
            {isAr ? "المحتوى المعروض لك:" : "Showing content for:"}
          </span>
          <span className="text-primary font-bold truncate">{current}</span>
        </div>
        <button
          onClick={openGate}
          className={`shrink-0 text-sm font-bold px-4 py-2 rounded-full bg-gold-gradient text-white shadow-glow hover:shadow-elegant transition ${
            isAr ? "font-arabic" : ""
          }`}
        >
          {c.switcher} ⇆
        </button>
      </div>
    </div>
  );
}
