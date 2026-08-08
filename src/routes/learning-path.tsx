import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  Compass,
  HeartHandshake,
  Search,
  CheckCircle2,
  Circle,
  ArrowLeft,
  ExternalLink,
} from "lucide-react";

export const Route = createFileRoute("/learning-path")({
  component: LearningPathPage,
  head: () => ({
    meta: [
      { title: "مسار تعلّم تفاعليّ حسب حالتك | البيّنة" },
      {
        name: "description",
        content:
          "اختر فئتك (غير مسلم، باحث عن الحقيقة، مهتدٍ حديثًا) واحصل على خطوات قراءة مرتّبة تربطك مباشرةً بالمحتوى المناسب في البيّنة.",
      },
      { property: "og:title", content: "مسار تعلّم تفاعليّ — البيّنة" },
      {
        property: "og:description",
        content: "خطوات قراءة مقترحة حسب فئتك، مع روابط مباشرة للمحتوى المناسب.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/learning-path" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "مسار تعلّم تفاعليّ — البيّنة" },
      { name: "twitter:description", content: "خطوات مرتّبة تناسب حالتك تمامًا." },
    ],
    links: [{ rel: "canonical", href: "/learning-path" }],
  }),
});

type Step = { title: string; desc: string; href: string; minutes: number; external?: boolean };
type Persona = {
  id: "seeking" | "truth" | "convert";
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  tagline: string;
  intro: string;
  steps: Step[];
};

const PERSONAS: Persona[] = [
  {
    id: "seeking",
    icon: Compass,
    label: "غير مسلم — أتعرّف فقط",
    tagline: "بلا ضغط، ولا التزام",
    intro:
      "ابدأ بصورةٍ عامّة هادئة: ما الإسلام؟ من الله؟ من محمد ﷺ؟ ثم أجب عن أكثر ما يشغلك.",
    steps: [
      { title: "جولة تعريفيّة قصيرة", desc: "نظرة عامّة على الإسلام في دقائق.", href: "/explore", minutes: 6 },
      { title: "من هو الله في الإسلام؟", desc: "أسماؤه وصفاته كما عرّف بها نفسه.", href: "/#pillars", minutes: 8 },
      { title: "اقرأ سورة الفاتحة بترجمتك", desc: "أوّل سورة في المصحف.", href: "https://quran.com/1", minutes: 5, external: true },
      { title: "أسئلة شائعة قبل أيّ خطوة", desc: "أشهر ما يسأله غير المسلم.", href: "/questions", minutes: 10 },
      { title: "فهرس الشبهات", desc: "كلّ اعتراض وردّه في مكانٍ واحد.", href: "/objections", minutes: 12 },
      { title: "أخلاق الإسلام العمليّة", desc: "كيف يبدو الدين في السلوك اليوميّ.", href: "/akhlaq", minutes: 9 },
    ],
  },
  {
    id: "truth",
    icon: Search,
    label: "باحث عن الحقيقة",
    tagline: "أريد أدلّة ومقارنة",
    intro:
      "أنت تقارن وتزن. هذه خطوات تركّز على الأدلّة العقليّة، صدق النبوّة، وحفظ النصّ، ثم المقارنة مع خلفيّتك.",
    steps: [
      { title: "٦ أدلّة عقليّة على وجود الله", desc: "من الحدوث إلى الضبط الدقيق.", href: "/for-atheists", minutes: 18 },
      { title: "العلم والقرآن — بميزان منصف", desc: "ما يصحّ وما لا يصحّ الاستدلال به.", href: "/science-quran", minutes: 14 },
      { title: "السيرة النبويّة", desc: "خطّ زمنيّ يفحص صدق الدعوة.", href: "/seerah", minutes: 20 },
      { title: "حجّيّة السنّة وحفظ النصّ", desc: "كيف وصلنا الوحي؟", href: "/hadith-authority", minutes: 15 },
      { title: "قضايا للمسيحيّين", desc: "الثالوث، ألوهيّة المسيح، الصلب.", href: "/for-christians", minutes: 22 },
      { title: "مقارنة مع اليهوديّة والهندوسيّة والبوذيّة", desc: "قراءة هادئة للفروق الجوهريّة.", href: "/judaism-islam", minutes: 16 },
      { title: "المسار الموجَّه الكامل", desc: "١٦ خطوة مع حفظ تقدّمك.", href: "/journey", minutes: 60 },
    ],
  },
  {
    id: "convert",
    icon: HeartHandshake,
    label: "مهتدٍ حديثًا",
    tagline: "أوّل ٤٠ يومًا",
    intro:
      "بارك الله لك. الأولويّة الآن: الطهارة والصلاة، ثم بناءٌ يوميّ هادئ، ثم أمانك مع أهلك ومجتمعك.",
    steps: [
      { title: "الطهارة — الوضوء والغسل", desc: "شرطُ الصلاة الأوّل خطوةً بخطوة.", href: "/taharah", minutes: 10 },
      { title: "الصلاة عمليًّا + مواقيتها", desc: "دليلٌ مصوّر مع جدول أسبوعيّ.", href: "/prayer", minutes: 18 },
      { title: "خطّة ٤٠ يومًا", desc: "رسالة يوميّة قصيرة تبني أساسك.", href: "/new-muslim/plan", minutes: 5 },
      { title: "مركز المسلم الجديد", desc: "كلّ ما تحتاجه مجمّعًا.", href: "/new-muslim-hub", minutes: 8 },
      { title: "كيف أخبر أهلي؟", desc: "دليل أمانٍ وتواصل بلا صدام.", href: "/tell-family", minutes: 12 },
      { title: "الصيام والزكاة", desc: "الركنان العمليّان بعد الصلاة.", href: "/fasting", minutes: 14 },
      { title: "احجز جلسة إرشاد أوّليّة", desc: "لقاءٌ قصير مع مرشد يجيب أسئلتك.", href: "/guidance-session", minutes: 30 },
    ],
  },
];

const STORAGE_KEY = "bayyinah.learningPath.v1";

function LearningPathPage() {
  const [persona, setPersona] = useState<Persona["id"] | null>(null);
  const [done, setDone] = useState<Record<string, true>>(() => {
    if (typeof window === "undefined") return {};
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  });

  const active = useMemo(() => PERSONAS.find((p) => p.id === persona) ?? null, [persona]);

  const toggle = (key: string) => {
    setDone((prev) => {
      const next = { ...prev };
      if (next[key]) delete next[key];
      else next[key] = true;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const percent = active
    ? Math.round(
        (active.steps.filter((_, i) => done[`${active.id}-${i}`]).length / active.steps.length) * 100,
      )
    : 0;

  return (
    <div dir="rtl" className="min-h-screen bg-background font-arabic">
      <SiteHeader lang="ar" />

      <main className="pt-28 pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-12">
            <div className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4">
              INTERACTIVE LEARNING PATH
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4 leading-tight">
              مسار تعلّم يناسبك أنت
            </h1>
            <p className="text-base md:text-lg text-foreground/75 max-w-2xl mx-auto leading-loose">
              اختر ما ينطبق عليك الآن، ونقترح عليك خطوات قراءة مرتّبة تربطك مباشرةً
              بالمحتوى المناسب — تستطيع تغيير اختيارك في أيّ وقت.
            </p>
            <div className="mx-auto mt-8 h-px w-24 bg-gold-gradient" />
          </header>

          {/* Persona chooser */}
          <div className="grid md:grid-cols-3 gap-4 mb-10">
            {PERSONAS.map((p) => {
              const Icon = p.icon;
              const selected = persona === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setPersona(p.id)}
                  className={`text-right rounded-2xl border p-5 transition ${
                    selected
                      ? "border-gold bg-gold/5 shadow-elegant"
                      : "border-border/60 bg-card hover:border-gold/50"
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${
                      selected ? "bg-gold-gradient text-primary" : "bg-muted text-foreground/70"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="font-semibold text-primary">{p.label}</div>
                  <div className="text-xs text-muted-foreground mt-1">{p.tagline}</div>
                </button>
              );
            })}
          </div>

          {!active ? (
            <p className="text-center text-foreground/60">اختر فئتك أعلاه لعرض خطواتك المقترحة.</p>
          ) : (
            <section className="rounded-2xl border border-border/60 bg-card p-6 md:p-8">
              <p className="text-foreground/75 leading-loose mb-6">{active.intro}</p>

              <div className="flex items-center gap-3 mb-6">
                <Progress value={percent} className="h-2 flex-1" />
                <span className="text-xs font-display text-muted-foreground whitespace-nowrap">
                  {percent}%
                </span>
              </div>

              <ol className="space-y-3">
                {active.steps.map((s, i) => {
                  const key = `${active.id}-${i}`;
                  const isDone = !!done[key];
                  const inner = (
                    <>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="text-[10px] font-display text-gold/80">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`font-semibold ${
                            isDone ? "text-muted-foreground line-through" : "text-primary"
                          }`}
                        >
                          {s.title}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-display">
                          {s.minutes} min
                        </span>
                        {s.external && <ExternalLink className="w-3 h-3 text-muted-foreground" />}
                      </div>
                      <p className="text-sm text-foreground/65 leading-relaxed">{s.desc}</p>
                    </>
                  );
                  return (
                    <li
                      key={key}
                      className={`group flex items-start gap-3 rounded-xl border p-4 transition ${
                        isDone ? "border-emerald/30 bg-emerald/5" : "border-border/60 hover:border-gold/50"
                      }`}
                    >
                      <button
                        onClick={() => toggle(key)}
                        aria-label={isDone ? "إلغاء التحديد" : "تمّ"}
                        className="shrink-0 mt-0.5"
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-6 h-6 text-emerald" />
                        ) : (
                          <Circle className="w-6 h-6 text-muted-foreground/50 group-hover:text-gold transition" />
                        )}
                      </button>
                      <div className="flex-1 min-w-0">
                        {s.external ? (
                          <a href={s.href} target="_blank" rel="noopener noreferrer" className="block">
                            {inner}
                          </a>
                        ) : s.href.includes("#") ? (
                          <a href={s.href} className="block">
                            {inner}
                          </a>
                        ) : (
                          <Link to={s.href} className="block">
                            {inner}
                          </Link>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-8 flex flex-wrap gap-3 justify-center">
                <Link to="/guidance-session">
                  <Button className="rounded-full">
                    <ArrowLeft className="w-4 h-4" />
                    احجز جلسة إرشاد
                  </Button>
                </Link>
                <Link to="/journey">
                  <Button variant="outline" className="rounded-full">
                    المسار الموجَّه الكامل
                  </Button>
                </Link>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
