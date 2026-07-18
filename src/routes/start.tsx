import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Sparkles, RotateCcw } from "lucide-react";

export const Route = createFileRoute("/start")({
  head: () => ({
    meta: [
      { title: "ابدأ رحلتك — مسار تفاعلي | البيّنة" },
      { name: "description", content: "أربع خطوات قصيرة تُوجّهك إلى المحتوى الأنسب لاهتمامك — سواء كنت باحثًا، متسائلًا، أو مسلمًا جديدًا." },
      { property: "og:title", content: "ابدأ رحلتك — مسار تفاعلي | البيّنة" },
      { property: "og:description", content: "مسار قصير يوجّهك للمحتوى المناسب حسب خلفيتك وسؤالك." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/start" },
    ],
    links: [{ rel: "canonical", href: "/start" }],
  }),
  component: StartWizard,
});

type Bg = "atheist" | "christian" | "jewish" | "hindu" | "buddhist" | "muslim-new" | "other";
type Goal = "explore" | "doubts" | "compare" | "ready" | "learn";
type Style = "read" | "listen" | "video" | "chat";

type Answers = { bg?: Bg; goal?: Goal; style?: Style };

const STEPS = [
  {
    key: "bg" as const,
    q: "ما خلفيّتك الحاليّة؟",
    hint: "لا نحكم — نستخدمها فقط لتقديم المحتوى الأنسب لك.",
    options: [
      { v: "atheist", label: "لا أؤمن بإله / لاديني" },
      { v: "christian", label: "مسيحي" },
      { v: "jewish", label: "يهودي" },
      { v: "hindu", label: "هندوسي" },
      { v: "buddhist", label: "بوذي" },
      { v: "muslim-new", label: "أسلمتُ حديثًا" },
      { v: "other", label: "شيء آخر / أفضّل ألّا أقول" },
    ],
  },
  {
    key: "goal" as const,
    q: "ما الذي تريده من الزيارة؟",
    hint: "اختر الأقرب — يمكن تغييره لاحقًا.",
    options: [
      { v: "explore", label: "أستكشف الإسلام لأوّل مرة" },
      { v: "doubts", label: "عندي شبهات وأسئلة صعبة" },
      { v: "compare", label: "أقارن الإسلام بديني الحالي" },
      { v: "ready", label: "أظنّني مستعدًّا وأريد الخطوة التالية" },
      { v: "learn", label: "أسلمت وأريد تعلّم الأساسيّات" },
    ],
  },
  {
    key: "style" as const,
    q: "كيف تفضّل أن تتعلّم؟",
    hint: "سنبدأ بما تفضّله، ثم نُنوّع.",
    options: [
      { v: "read", label: "قراءة نصوص قصيرة" },
      { v: "listen", label: "استماع للقرآن أو محاضرات" },
      { v: "video", label: "مشاهدة قصص وفيديوهات" },
      { v: "chat", label: "حوار مع مساعد ذكي" },
    ],
  },
];

type Reco = { title: string; desc: string; to: string; badge?: string };

function recommend(a: Answers): Reco[] {
  const out: Reco[] = [];

  // Primary by goal
  if (a.goal === "ready") {
    out.push({ title: "أريد أن أُسلم الآن", desc: "الشهادة نصًّا وصوتًا، وخطوات فوريّة للتواصل.", to: "/journey", badge: "ابدأ هنا" });
  }
  if (a.goal === "learn" || a.bg === "muslim-new") {
    out.push({ title: "خطّة ٤٠ يومًا للمسلم الجديد", desc: "درس يوميّ قصير: الوضوء، الصلاة، الأذكار.", to: "/new-muslim/plan", badge: "الأنسب لك" });
    out.push({ title: "هدية المسلم الجديد", desc: "مصحف وكتب وسواك ولباس — تصل إلى بيتك.", to: "/gift-send" });
  }
  if (a.goal === "doubts") {
    if (a.bg === "atheist") out.push({ title: "ردٌّ للاديني", desc: "دلائل وجود الله والنبوّة بلغة عصريّة.", to: "/atheism-response", badge: "الأنسب لك" });
    else out.push({ title: "شبهات عميقة", desc: "أجوبة مدروسة على أصعب الأسئلة.", to: "/journey" });
  }
  if (a.goal === "compare") {
    if (a.bg === "christian") out.push({ title: "للمسيحيّين", desc: "مقارنة عقديّة موجزة ومحترمة.", to: "/for-christians", badge: "الأنسب لك" });
    if (a.bg === "jewish") out.push({ title: "اليهوديّة والإسلام", desc: "نقاط الالتقاء والاختلاف.", to: "/judaism-islam", badge: "الأنسب لك" });
    if (a.bg === "hindu") out.push({ title: "الهندوسيّة والإسلام", desc: "مقارنة موجزة.", to: "/hinduism-islam", badge: "الأنسب لك" });
    if (a.bg === "buddhist") out.push({ title: "البوذيّة والإسلام", desc: "مقارنة موجزة.", to: "/buddhism-islam", badge: "الأنسب لك" });
    if (a.bg === "atheist") out.push({ title: "للاديني", desc: "لماذا الإسلام؟", to: "/for-atheists", badge: "الأنسب لك" });
  }
  if (a.goal === "explore") {
    out.push({ title: "أركان الإيمان", desc: "الإسلام في ست دقائق.", to: "/journey", badge: "ابدأ هنا" });
    out.push({ title: "قصص من اهتدى", desc: "شهادات حيّة من حول العالم.", to: "/" });
  }

  // Style additions
  if (a.style === "listen") out.push({ title: "استمع للقرآن", desc: "مقاطع قصيرة بترجمة لغتك.", to: "/resources" });
  if (a.style === "chat") out.push({ title: "دردش مع «نور»", desc: "مساعد ذكيّ يجيب على أسئلتك فورًا.", to: "/" });
  if (a.style === "video") out.push({ title: "قصص مصوّرة", desc: "فيديوهات قصيرة تفاعليّة.", to: "/reflect" });

  // Always
  out.push({ title: "مسار القراءة الكامل", desc: "١٦ خطوة مرتّبة من البداية.", to: "/journey" });

  // Dedup by `to`
  const seen = new Set<string>();
  return out.filter((r) => (seen.has(r.to) ? false : (seen.add(r.to), true))).slice(0, 5);
}

function StartWizard() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [done, setDone] = useState(false);

  const total = STEPS.length;
  const current = STEPS[step];
  const value = current ? answers[current.key] : undefined;
  const progress = done ? 100 : Math.round(((step + (value ? 1 : 0)) / (total + 1)) * 100);

  const recos = useMemo(() => (done ? recommend(answers) : []), [done, answers]);

  function pick(v: string) {
    if (!current) return;
    const next = { ...answers, [current.key]: v as never };
    setAnswers(next);
    setTimeout(() => {
      if (step < total - 1) setStep(step + 1);
      else setDone(true);
    }, 180);
  }

  function reset() { setAnswers({}); setStep(0); setDone(false); }

  return (
    <main dir="rtl" className="min-h-screen bg-background text-foreground">
      <SiteHeader lang="ar" />

      <section className="max-w-2xl mx-auto px-6 pt-28 pb-16">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 text-xs tracking-[0.35em] font-display text-gold uppercase mb-3">
            <Sparkles className="w-4 h-4" /> INTERACTIVE PATH
          </div>
          <h1 className="font-arabic text-3xl md:text-5xl font-bold text-primary mb-3">مسارُك في ٣ خطوات</h1>
          <p className="font-arabic text-foreground/75 leading-loose">
            أجب على أسئلة قصيرة — سنُرشدك إلى المحتوى الأنسب لخلفيّتك واهتمامك.
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-xs text-muted-foreground font-arabic mb-2">
            <span>الخطوة {done ? total : step + 1} من {total}</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 bg-border/50 rounded-full overflow-hidden">
            <div className="h-full bg-gold-gradient transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {!done && current && (
          <div className="bg-card border border-border/60 rounded-3xl p-7 md:p-9 shadow-elegant">
            <h2 className="font-arabic text-2xl font-bold text-primary mb-2">{current.q}</h2>
            <p className="font-arabic text-sm text-muted-foreground mb-6">{current.hint}</p>

            <div className="space-y-2.5">
              {current.options.map((opt) => {
                const active = value === opt.v;
                return (
                  <button
                    key={opt.v}
                    type="button"
                    onClick={() => pick(opt.v)}
                    className={`w-full text-start p-4 rounded-2xl border-2 transition-all font-arabic ${
                      active ? "border-gold bg-gold/10 text-primary shadow-glow" : "border-border hover:border-gold/50 hover:bg-gold/5"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="flex justify-between mt-7">
              <Button variant="ghost" disabled={step === 0}
                onClick={() => setStep(Math.max(0, step - 1))} className="gap-2 font-arabic">
                <ArrowRight className="w-4 h-4" /> السابق
              </Button>
              <span className="text-xs text-muted-foreground font-arabic self-center">اختر إجابة للمتابعة</span>
            </div>
          </div>
        )}

        {done && (
          <div className="space-y-6">
            <div className="bg-card border border-gold/40 rounded-3xl p-7 shadow-elegant text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold-gradient mb-3">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h2 className="font-arabic text-2xl font-bold text-primary mb-1">هذا مسارُك المقترح</h2>
              <p className="font-arabic text-sm text-muted-foreground">اختر أيّ بطاقة للبدء — الترتيب من الأنسب.</p>
            </div>

            <div className="grid gap-3">
              {recos.map((r, i) => (
                <Link
                  key={r.to + i}
                  to={r.to}
                  className="group flex items-center justify-between gap-4 p-5 rounded-2xl border border-border/60 bg-card hover:border-gold/60 hover:shadow-elegant transition-all"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-arabic text-lg font-bold text-primary">{r.title}</h3>
                      {r.badge && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gold-gradient text-white tracking-wider">
                          {r.badge}
                        </span>
                      )}
                    </div>
                    <p className="font-arabic text-sm text-foreground/70">{r.desc}</p>
                  </div>
                  <ArrowLeft className="w-5 h-5 text-gold group-hover:-translate-x-1 transition-transform shrink-0" />
                </Link>
              ))}
            </div>

            <div className="flex justify-center pt-2">
              <Button variant="outline" onClick={reset} className="gap-2 font-arabic">
                <RotateCcw className="w-4 h-4" /> إعادة الاختبار
              </Button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
