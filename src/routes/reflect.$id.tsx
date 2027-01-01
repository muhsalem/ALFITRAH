import { createFileRoute, Link, useNavigate, notFound } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Play, Pause, RotateCcw, Sparkles, ChevronLeft } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { getSession, getNextSession } from "@/lib/reflect-sessions";

const STORAGE_KEY = "reflect_completed_v1";
const JOURNAL_KEY = "reflect_journal_v1";

export const Route = createFileRoute("/reflect/$id")({
  component: ReflectSessionPage,
  loader: ({ params }) => {
    const s = getSession(params.id);
    if (!s) throw notFound();
    return { session: s };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "جلسة تأمل | الفطرة" }, { name: "robots", content: "noindex" }] };
    }
    const s = loaderData.session;
    return {
      meta: [
        { title: `${s.title} — بوّابة التأمل | الفطرة` },
        { name: "description", content: s.intro },
        { property: "og:title", content: s.title },
        { property: "og:description", content: s.intro },
        { property: "og:image", content: "https://fitrahglobal.lovable.app/og-image-ar.jpg?v=fitrah-2027" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
});

type Step = "intro" | "question" | "breath" | "passage" | "journal" | "done";

function ReflectSessionPage() {
  const { session: s } = Route.useLoaderData();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("intro");
  const [remaining, setRemaining] = useState(s.breathSeconds);
  const [running, setRunning] = useState(false);
  const [journal, setJournal] = useState("");
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const next = getNextSession(s.id);

  // reset when session id changes
  useEffect(() => {
    setStep("intro");
    setRemaining(s.breathSeconds);
    setRunning(false);
    try {
      const raw = localStorage.getItem(JOURNAL_KEY);
      const all = raw ? JSON.parse(raw) : {};
      setJournal(all[s.id] || "");
    } catch {
      setJournal("");
    }
  }, [s.id, s.breathSeconds]);

  // breath timer
  useEffect(() => {
    if (!running) return;
    timerRef.current = setInterval(() => {
      setRemaining((r: number) => {
        if (r <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          setRunning(false);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [running]);

  function saveJournal(value: string) {
    setJournal(value);
    try {
      const raw = localStorage.getItem(JOURNAL_KEY);
      const all = raw ? JSON.parse(raw) : {};
      all[s.id] = value;
      localStorage.setItem(JOURNAL_KEY, JSON.stringify(all));
    } catch {}
  }

  function markComplete() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const arr: string[] = raw ? JSON.parse(raw) : [];
      if (!arr.includes(s.id)) arr.push(s.id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
    } catch {}
    setStep("done");
  }

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const progress =
    ((s.breathSeconds - remaining) / s.breathSeconds) * 100;

  return (
    <div dir="rtl" className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-2xl px-4 py-10">
        <Link
          to="/reflect"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6"
        >
          <ChevronLeft className="h-4 w-4" />
          كل الجلسات
        </Link>

        <div className="mb-6 text-center">
          <div className="text-xs text-primary mb-1">{s.theme} · {s.duration}</div>
          <h1 className="text-2xl md:text-3xl font-bold">{s.title}</h1>
        </div>

        <div className="rounded-3xl border border-border/60 bg-card/60 p-6 md:p-10 min-h-[380px] flex flex-col">
          {step === "intro" && (
            <div className="flex-1 flex flex-col justify-center text-center">
              <p className="text-lg leading-loose text-muted-foreground">
                {s.intro}
              </p>
              <div className="mt-8">
                <Button size="lg" onClick={() => setStep("question")}>
                  ابدأ الجلسة
                </Button>
              </div>
            </div>
          )}

          {step === "question" && (
            <div className="flex-1 flex flex-col justify-center text-center">
              <Sparkles className="h-6 w-6 text-primary mx-auto mb-4" />
              <p className="text-xl md:text-2xl font-medium leading-loose">
                {s.question}
              </p>
              <p className="text-sm text-muted-foreground mt-6">
                لا تسرع في الإجابة. تنفّس معنا.
              </p>
              <div className="mt-8">
                <Button
                  size="lg"
                  onClick={() => {
                    setStep("breath");
                    setRunning(true);
                  }}
                >
                  دقيقة صمت
                </Button>
              </div>
            </div>
          )}

          {step === "breath" && (
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <div className="relative h-40 w-40 mb-6">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50" cy="50" r="45"
                    className="stroke-muted"
                    strokeWidth="4" fill="none"
                  />
                  <circle
                    cx="50" cy="50" r="45"
                    className="stroke-primary transition-all"
                    strokeWidth="4" fill="none"
                    strokeDasharray={2 * Math.PI * 45}
                    strokeDashoffset={2 * Math.PI * 45 * (1 - progress / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-2xl font-semibold">
                  {mins}:{secs.toString().padStart(2, "0")}
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                {running ? "شهيقًا… زفيرًا… دع السؤال يستقر." : remaining === 0 ? "انتهى الوقت." : "متوقّف"}
              </p>
              <div className="flex gap-2">
                {remaining > 0 && (
                  <Button
                    variant="outline"
                    onClick={() => setRunning((r) => !r)}
                  >
                    {running ? <Pause className="h-4 w-4 me-1" /> : <Play className="h-4 w-4 me-1" />}
                    {running ? "إيقاف" : "متابعة"}
                  </Button>
                )}
                <Button
                  variant="ghost"
                  onClick={() => {
                    setRemaining(s.breathSeconds);
                    setRunning(false);
                  }}
                >
                  <RotateCcw className="h-4 w-4 me-1" />
                  إعادة
                </Button>
                <Button onClick={() => { setRunning(false); setStep("passage"); }}>
                  تابع
                </Button>
              </div>
            </div>
          )}

          {step === "passage" && (
            <div className="flex-1 flex flex-col justify-center text-center">
              <p className="text-2xl md:text-3xl font-arabic leading-loose text-primary mb-2">
                {s.passage.text}
              </p>
              <p className="text-xs text-muted-foreground mb-6">
                — {s.passage.source}
              </p>
              <p className="text-base md:text-lg leading-loose text-foreground/90 max-w-xl mx-auto">
                {s.passage.reflection}
              </p>
              <div className="mt-8">
                <Button size="lg" onClick={() => setStep("journal")}>
                  اكتب انطباعك
                </Button>
              </div>
            </div>
          )}

          {step === "journal" && (
            <div className="flex-1 flex flex-col">
              <p className="text-base md:text-lg text-foreground/90 mb-3">
                {s.journalPrompt}
              </p>
              <Textarea
                value={journal}
                onChange={(e) => saveJournal(e.target.value)}
                placeholder="اكتب بصدق. لن يقرأه أحد سواك — يُحفظ في جهازك فقط."
                className="min-h-[180px] text-base leading-loose"
                dir="rtl"
              />
              <p className="text-xs text-muted-foreground mt-2">
                يُحفظ تلقائيًا في متصفّحك.
              </p>
              <div className="mt-6 flex justify-end">
                <Button size="lg" onClick={markComplete}>
                  إنهاء الجلسة
                </Button>
              </div>
            </div>
          )}

          {step === "done" && (
            <div className="flex-1 flex flex-col justify-center text-center">
              <div className="mx-auto h-14 w-14 rounded-full bg-primary/15 flex items-center justify-center mb-4">
                <Sparkles className="h-7 w-7 text-primary" />
              </div>
              <p className="text-lg md:text-xl leading-loose mb-6">
                {s.closing}
              </p>
              <div className="flex flex-col sm:flex-row gap-2 justify-center">
                {next ? (
                  <Button
                    size="lg"
                    onClick={() =>
                      navigate({ to: "/reflect/$id", params: { id: next.id } })
                    }
                  >
                    الجلسة التالية: {next.title}
                  </Button>
                ) : (
                  <Button
                    size="lg"
                    onClick={() => navigate({ to: "/journey" })}
                  >
                    ابدأ مسار القراءة
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => navigate({ to: "/reflect" })}
                >
                  عودة للبوّابة
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
