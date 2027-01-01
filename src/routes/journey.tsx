import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  ScrollText,
  Compass,
  MessagesSquare,
  CheckCircle2,
  Circle,
  ExternalLink,
  RotateCcw,
  Trophy,
  Cloud,
  CloudOff,
  LogIn,
  LogOut,
} from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import {
  getJourneyProgress,
  toggleJourneyStep,
  syncJourneyProgress,
  resetJourneyProgress,
} from "@/lib/journey.functions";
import { toast } from "sonner";

export const Route = createFileRoute("/journey")({
  component: JourneyPage,
  head: () => ({
    meta: [
      { title: "مسار القراءة — التعريف، الوحي، الفهم، الحوار | AL-FITRAH" },
      {
        name: "description",
        content:
          "رحلة قراءة من ٤ مسارات متدرّجة: التعريف بالإسلام، الوحي (قرآن وسنة)، الفهم (تفسير وسيرة)، الحوار (مقارنة وشبهات) — مع حفظ تقدّمك تلقائيًا.",
      },
      { property: "og:title", content: "مسار القراءة الموجَّه — AL-FITRAH" },
      {
        property: "og:description",
        content: "٤ مسارات متدرّجة لفهم الإسلام، مع تتبّع تقدّمك وحفظه.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/journey" },
      { property: "og:locale", content: "ar_AR" },
      { property: "og:image", content: "https://fitrahglobal.lovable.app/og-image-ar.jpg?v=fitrah-2027" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "الفطرة — مسار القراءة الموجَّه" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "مسار القراءة — الفطرة" },
      { name: "twitter:description", content: "٤ مسارات متدرّجة لفهم الإسلام مع حفظ تقدّمك." },
      { name: "twitter:image", content: "https://fitrahglobal.lovable.app/og-image-ar.jpg?v=fitrah-2027" },
    ],
    links: [{ rel: "canonical", href: "/journey" }],
  }),
});

type Step = {
  id: string;
  title: string;
  desc: string;
  href: string;
  minutes: number;
  external?: boolean;
};

type Track = {
  id: "intro" | "revelation" | "understanding" | "dialogue";
  order: number;
  icon: React.ComponentType<{ className?: string }>;
  eyebrow: string;
  title: string;
  intro: string;
  steps: Step[];
};

const TRACKS: Track[] = [
  {
    id: "intro",
    order: 1,
    icon: BookOpen,
    eyebrow: "المسار الأول",
    title: "التعريف — ابدأ من هنا",
    intro:
      "مدخل هادئ يجيب على: ما الإسلام؟ من الله؟ من محمد ﷺ؟ ولماذا يهمّك هذا اليوم.",
    steps: [
      {
        id: "intro-1",
        title: "نظرة عامة على الإسلام",
        desc: "تعريفٌ مختصر بالعقيدة والأركان.",
        href: "/#pillars",
        minutes: 6,
      },
      {
        id: "intro-2",
        title: "من هو الله في الإسلام؟",
        desc: "أسماء الله الحسنى وصفاته كما عرّف بها نفسه.",
        href: "/#pillars",
        minutes: 8,
      },
      {
        id: "intro-3",
        title: "من هو محمد ﷺ؟",
        desc: "السيرة المختصرة والصفات الأخلاقية.",
        href: "/#hadiths",
        minutes: 10,
      },
      {
        id: "intro-4",
        title: "قبل الشهادة — مخاوفك مشروعة",
        desc: "إجابات لأكثر الأسئلة شيوعًا قبل الإسلام.",
        href: "/#preconversion",
        minutes: 12,
      },
    ],
  },
  {
    id: "revelation",
    order: 2,
    icon: ScrollText,
    eyebrow: "المسار الثاني",
    title: "الوحي — اقرأ المصدر مباشرة",
    intro:
      "بدل أن يحدّثك أحد عن الإسلام، اقرأ نصّه الأصلي: القرآن والسنة من مصادرها الموثّقة.",
    steps: [
      {
        id: "rev-1",
        title: "اقرأ سورة الفاتحة بترجمتك",
        desc: "أوّل سورة في المصحف — ملخّص العلاقة بين العبد وربّه.",
        href: "https://quran.com/1",
        minutes: 5,
        external: true,
      },
      {
        id: "rev-2",
        title: "اقرأ سورة الإخلاص",
        desc: "تعريف الله بنفسه في ٤ آيات.",
        href: "https://quran.com/112",
        minutes: 3,
        external: true,
      },
      {
        id: "rev-3",
        title: "اقرأ سورة الرحمن",
        desc: "نِعم الله وآياته في الكون.",
        href: "https://quran.com/55",
        minutes: 12,
        external: true,
      },
      {
        id: "rev-4",
        title: "الأربعون النووية — السنة المختارة",
        desc: "٤٠ حديثًا جامعًا لأصول الإسلام.",
        href: "https://sunnah.com/nawawi40",
        minutes: 25,
        external: true,
      },
    ],
  },
  {
    id: "understanding",
    order: 3,
    icon: Compass,
    eyebrow: "المسار الثالث",
    title: "الفهم — تفسير وسيرة",
    intro:
      "بعد القراءة يأتي السؤال: لماذا نزلت هذه الآية؟ وكيف عاش النبي ﷺ ما يدعو إليه؟",
    steps: [
      {
        id: "und-1",
        title: "تفسير سورة الفاتحة (ابن كثير)",
        desc: "أشهر تفسيرٍ كلاسيكي مترجم.",
        href: "https://quran.com/1?translations=169",
        minutes: 15,
        external: true,
      },
      {
        id: "und-2",
        title: "الرحيق المختوم — السيرة",
        desc: "أبرز محطّات حياة النبي ﷺ.",
        href: "https://archive.org/details/TheSealedNectar",
        minutes: 45,
        external: true,
      },
      {
        id: "und-3",
        title: "أدلّة الإيمان (عقلية ونقلية)",
        desc: "براهين عقلية وعلمية في القرآن.",
        href: "/#proofs",
        minutes: 14,
      },
      {
        id: "und-4",
        title: "شُبهات معمّقة وردودها",
        desc: "١٠ أسئلة وُجهت للإسلام والإجابة الهادئة عنها.",
        href: "/#doubts",
        minutes: 20,
      },
    ],
  },
  {
    id: "dialogue",
    order: 4,
    icon: MessagesSquare,
    eyebrow: "المسار الرابع",
    title: "الحوار — مقارنة وشبهات",
    intro:
      "للباحث الذي يريد أن يقارن بهدوء: ما الفرق بين الإسلام وغيره؟ وكيف نردّ على الانتقادات؟",
    steps: [
      {
        id: "dia-1",
        title: "عيسى عليه السلام في الإسلام",
        desc: "موقف الإسلام من المسيح والمسيحية.",
        href: "/#jesus",
        minutes: 12,
      },
      {
        id: "dia-2",
        title: "مقارنة بين الأديان",
        desc: "جدول مقارنة هادئ بين الإسلام والمسيحية والهندوسية والإلحاد.",
        href: "/#compare",
        minutes: 10,
      },
      {
        id: "dia-3",
        title: "للملحدين — ٦ أدلّة عقلية",
        desc: "من الحدوث إلى الضبط الدقيق.",
        href: "/for-atheists",
        minutes: 18,
      },
      {
        id: "dia-4",
        title: "للمسيحيين — قضايا جوهرية",
        desc: "الثالوث، ألوهية المسيح، الصلب، حفظ النص.",
        href: "/for-christians",
        minutes: 22,
      },
    ],
  },
];

const STORAGE_KEY = "noor.journey.v1";

type ProgressMap = Record<string, true>;

function loadProgress(): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveProgress(p: ProgressMap) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    /* ignore */
  }
}

function JourneyPage() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState<ProgressMap>({});
  const [hydrated, setHydrated] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);

  const fetchProgress = useServerFn(getJourneyProgress);
  const toggleRemote = useServerFn(toggleJourneyStep);
  const mergeRemote = useServerFn(syncJourneyProgress);
  const resetRemote = useServerFn(resetJourneyProgress);

  // Initial load: local first, then merge with cloud if signed in
  useEffect(() => {
    const local = loadProgress();
    setProgress(local);
    setHydrated(true);

    // A/B attribution — mark journey_start once per visitor with their variant
    void import("@/lib/ab-client").then(
      ({ FIRST_IMPRESSION_EXPERIMENT, getStoredVariant, trackAbOnce }) => {
        const v = getStoredVariant(FIRST_IMPRESSION_EXPERIMENT);
        if (v) trackAbOnce(FIRST_IMPRESSION_EXPERIMENT, v, "journey_start");
      },
    );


    (async () => {
      const { data } = await supabase.auth.getSession();
      const session = data.session;
      if (!session) return;
      setUserEmail(session.user.email ?? null);
      setSyncing(true);
      try {
        // Push local-only steps up, then pull authoritative cloud list
        const localIds = Object.keys(local);
        if (localIds.length > 0) {
          await mergeRemote({ data: { stepIds: localIds } });
        }
        const cloudIds = await fetchProgress();
        const merged: ProgressMap = {};
        cloudIds.forEach((id) => (merged[id] = true));
        setProgress(merged);
        saveProgress(merged);
      } catch (e) {
        console.error("journey sync failed", e);
      } finally {
        setSyncing(false);
      }
    })();

    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT") setUserEmail(null);
      if (event === "SIGNED_IN") setUserEmail(session?.user.email ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, [fetchProgress, mergeRemote]);

  const toggle = async (stepId: string) => {
    const wasDone = !!progress[stepId];
    const nextDone = !wasDone;
    setProgress((prev) => {
      const next = { ...prev };
      if (nextDone) next[stepId] = true;
      else delete next[stepId];
      saveProgress(next);
      return next;
    });
    if (userEmail) {
      try {
        await toggleRemote({ data: { stepId, done: nextDone } });
      } catch (e) {
        console.error(e);
        toast.error("تعذّر حفظ التقدّم في السحابة");
      }
    }
  };

  const reset = async () => {
    if (!confirm("هل تريد إعادة ضبط تقدّمك بالكامل؟")) return;
    saveProgress({});
    setProgress({});
    if (userEmail) {
      try {
        await resetRemote();
      } catch {
        toast.error("تعذّر إعادة ضبط السحابة");
      }
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUserEmail(null);
    toast.success("تم تسجيل الخروج — التقدّم لا يزال محفوظًا محليًّا");
  };


  const totals = useMemo(() => {
    const total = TRACKS.reduce((a, t) => a + t.steps.length, 0);
    const done = TRACKS.reduce(
      (a, t) => a + t.steps.filter((s) => progress[s.id]).length,
      0,
    );
    return { total, done, percent: total ? Math.round((done / total) * 100) : 0 };
  }, [progress]);

  return (
    <div dir="rtl" className="min-h-screen bg-background font-arabic">
      <SiteHeader lang="ar" />

      <main className="pt-28 pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          <header className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/5 mb-5">
              <Trophy className="w-3.5 h-3.5 text-gold" />
              <span className="text-[10px] tracking-[0.3em] font-display text-gold uppercase">
                Guided Journey
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4 font-arabic">
              مسار القراءة الموجَّه
            </h1>
            <p className="text-base md:text-lg text-foreground/75 max-w-2xl mx-auto leading-relaxed font-arabic">
              أربعة مسارات متدرّجة: <b>التعريف</b> ← <b>الوحي</b> ← <b>الفهم</b> ←{" "}
              <b>الحوار</b>. اقرأ خطوة بخطوة، وسنحفظ تقدّمك على جهازك تلقائيًا.
            </p>
          </header>

          {/* Overall progress */}
          <div className="mb-12 rounded-2xl border border-border/60 bg-card p-6 md:p-8">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-[10px] tracking-[0.3em] font-display text-gold uppercase mb-1">
                  Overall Progress
                </div>
                <div className="text-xl font-bold text-primary font-arabic">
                  {hydrated ? `${totals.done} من ${totals.total} خطوة` : "—"}
                </div>
              </div>
              <div className="text-3xl font-bold text-gold font-display">
                {hydrated ? `${totals.percent}%` : "0%"}
              </div>
            </div>
            <Progress value={hydrated ? totals.percent : 0} className="h-3" />
            <div className="flex items-center justify-between mt-4 text-xs text-muted-foreground gap-3 flex-wrap">
              <div className="flex items-center gap-2 font-arabic">
                {userEmail ? (
                  <>
                    <Cloud className="w-3.5 h-3.5 text-emerald" />
                    <span>
                      مزامنة سحابية مفعّلة —{" "}
                      <span dir="ltr" className="font-display text-foreground/80">
                        {userEmail}
                      </span>
                      {syncing && " (يتم التحديث…)"}
                    </span>
                  </>
                ) : (
                  <>
                    <CloudOff className="w-3.5 h-3.5" />
                    <span>محفوظ محليًّا فقط على هذا الجهاز.</span>
                  </>
                )}
              </div>
              <div className="flex items-center gap-3">
                {userEmail ? (
                  <button
                    onClick={signOut}
                    className="inline-flex items-center gap-1.5 hover:text-foreground transition"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span className="font-arabic">خروج</span>
                  </button>
                ) : (
                  <button
                    onClick={() => navigate({ to: "/auth" })}
                    className="inline-flex items-center gap-1.5 text-gold hover:underline"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span className="font-arabic">سجّل دخولك للمزامنة</span>
                  </button>
                )}
                <button
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 hover:text-destructive transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="font-arabic">إعادة الضبط</span>
                </button>
              </div>
            </div>

          </div>

          {/* Tracks */}
          <div className="space-y-10">
            {TRACKS.map((t) => {
              const Icon = t.icon;
              const doneCount = t.steps.filter((s) => progress[s.id]).length;
              const percent = Math.round((doneCount / t.steps.length) * 100);
              const completed = doneCount === t.steps.length;

              return (
                <section
                  key={t.id}
                  className={`rounded-2xl border bg-card p-6 md:p-8 transition ${
                    completed ? "border-emerald/50 shadow-elegant" : "border-border/60"
                  }`}
                >
                  <div className="flex items-start gap-4 mb-5">
                    <div
                      className={`shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center ${
                        completed
                          ? "bg-emerald text-white"
                          : "bg-gold-gradient text-primary"
                      }`}
                    >
                      {completed ? (
                        <CheckCircle2 className="w-6 h-6" />
                      ) : (
                        <Icon className="w-6 h-6" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] tracking-[0.3em] font-display text-gold uppercase mb-1">
                        {t.eyebrow}
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold text-primary leading-tight font-arabic">
                        {t.title}
                      </h2>
                      <p className="mt-2 text-sm md:text-base text-foreground/70 max-w-3xl leading-relaxed font-arabic">
                        {t.intro}
                      </p>
                      <div className="mt-4 flex items-center gap-3">
                        <Progress value={hydrated ? percent : 0} className="h-2 flex-1" />
                        <span className="text-xs font-display text-muted-foreground whitespace-nowrap">
                          {hydrated ? `${doneCount}/${t.steps.length}` : "—"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {t.steps.map((s, i) => {
                      const done = !!progress[s.id];
                      const isExternal = s.external;
                      const inner = (
                        <>
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="text-[10px] font-display text-gold/80">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span
                              className={`font-semibold font-arabic ${
                                done
                                  ? "text-muted-foreground line-through"
                                  : "text-primary"
                              }`}
                            >
                              {s.title}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-display">
                              {s.minutes} min
                            </span>
                            {isExternal && (
                              <ExternalLink className="w-3 h-3 text-muted-foreground" />
                            )}
                          </div>
                          <p className="text-sm text-foreground/65 leading-relaxed font-arabic">
                            {s.desc}
                          </p>
                        </>
                      );

                      return (
                        <li
                          key={s.id}
                          className={`group flex items-start gap-3 rounded-xl border p-4 transition ${
                            done
                              ? "border-emerald/30 bg-emerald/5"
                              : "border-border/60 hover:border-gold/50"
                          }`}
                        >
                          <button
                            onClick={() => toggle(s.id)}
                            aria-label={done ? "إلغاء التحديد" : "تم"}
                            className="shrink-0 mt-0.5"
                          >
                            {done ? (
                              <CheckCircle2 className="w-6 h-6 text-emerald" />
                            ) : (
                              <Circle className="w-6 h-6 text-muted-foreground/50 group-hover:text-gold transition" />
                            )}
                          </button>

                          <div className="flex-1 min-w-0">
                            {isExternal ? (
                              <a
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block"
                              >
                                {inner}
                              </a>
                            ) : s.href.startsWith("/") && !s.href.includes("#") ? (
                              <Link to={s.href} className="block">
                                {inner}
                              </Link>
                            ) : (
                              <a href={s.href} className="block">
                                {inner}
                              </a>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {completed && (
                    <div className="mt-5 flex items-center gap-2 text-emerald text-sm font-arabic">
                      <Trophy className="w-4 h-4" />
                      أتممتَ هذا المسار — بارك الله فيك.
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          {/* Footer CTA */}
          <div className="mt-14 p-6 md:p-8 rounded-2xl border border-gold/30 bg-gold/5 text-center">
            <p className="text-base text-foreground/80 leading-relaxed max-w-3xl mx-auto font-arabic mb-4">
              عند إتمامك للمسارات الأربعة تكون قد قطعتَ شوطًا حقيقيًّا في فهم
              الإسلام. وإن أردتَ نطق الشهادة، فالباب مفتوح متى شئت — بلا ضغط.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/resources">
                <Button variant="outline">المصادر الموثّقة</Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline">تواصل مع مرشد</Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
