import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { ReportButton } from "@/components/site/ReportButton";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/steadfast")({
  head: () => ({
    meta: [
      { title: "أثبت — بناء حياةٍ إيمانيّة مستقرّة · البيّنة" },
      {
        name: "description",
        content:
          "برنامج «أثبت» بعد الإسلام أو بعد التوبة: اثنا عشر محورًا عمليًّا — الصلاة، القرآن، الذكر، الأخلاق، الصبر، ضبط النفس، الأسرة، المال، الوقت، والصحبة الصالحة.",
      },
      { property: "og:title", content: "أثبت — البيّنة" },
      {
        property: "og:description",
        content: "١٢ محورًا صغيرًا يبني كلٌّ منها عادةً تدوم، مع تتبّع تقدّمك على جهازك.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/steadfast" }],
  }),
  component: SteadfastPage,
});

type Axis = { id: string; title: string; goal: string; how: string; to?: string };

const AXES: Axis[] = [
  { id: "salah", title: "الصلاة", goal: "خمس صلوات في وقتها", how: "ابدأ بفرضٍ واحد ثابت أسبوعًا، ثم أضف الذي يليه.", to: "/prayer" },
  { id: "quran", title: "القرآن", goal: "وردٌ يوميّ لا ينقطع", how: "صفحة واحدة، أو دقيقتان استماعًا في الطريق.", to: "/resources" },
  { id: "dhikr", title: "الذكر", goal: "أذكار الصباح والمساء", how: "اربطها بعادةٍ قائمة: بعد الفجر، وبعد المغرب.", to: "/journey" },
  { id: "akhlaq", title: "الأخلاق", goal: "صدقٌ ورفقٌ في التعامل", how: "اختر خُلقًا واحدًا شهريًّا وراقبه.", to: "/akhlaq" },
  { id: "sabr", title: "الصبر", goal: "ثباتٌ عند الابتلاء", how: "سجّل نعمةً واحدة كلّ ليلة قبل النوم." },
  { id: "tawbah", title: "التوبة", goal: "لا تراكم على القلب", how: "استغفار يوميّ ومحاسبة قصيرة، بلا جلد للذات.", to: "/return-to-allah" },
  { id: "nafs", title: "ضبط النفس", goal: "تحكّمٌ في الشهوة والغضب", how: "احذف مصدر الفتنة بدل مقاومته يوميًّا." },
  { id: "family", title: "الأسرة", goal: "برٌّ وصلةٌ ولو اختلفتم", how: "اتّصالٌ أسبوعيّ ثابت مهما كان الردّ.", to: "/tell-family" },
  { id: "work", title: "العمل", goal: "إتقانٌ وأمانة", how: "الإحسان في عملك عبادة، لا مجرّد مهنة." },
  { id: "money", title: "المال", goal: "كسبٌ حلال وزكاةٌ منضبطة", how: "راجع مصادر دخلك مرّة، ثم احسب زكاتك سنويًّا.", to: "/zakat" },
  { id: "time", title: "الوقت", goal: "يومٌ له هيكل", how: "ثبّت موعد النوم — فهو أصل انضباط الفجر." },
  { id: "companions", title: "الصحبة الصالحة", goal: "صديقٌ واحد يعينك", how: "اطلب مرافقًا؛ الثبات وحيدًا أصعب بكثير.", to: "/buddy-match" },
];

const KEY = "bayyinah.steadfast.v1";

function SteadfastPage() {
  const [done, setDone] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setDone(JSON.parse(raw) as string[]);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  function toggle(id: string) {
    setDone((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }

  const pct = ready ? Math.round((done.length / AXES.length) * 100) : 0;

  return (
    <main id="main-content" tabIndex={-1} dir="rtl" className="min-h-dvh bg-background text-foreground">
      <SiteHeader lang="ar" />

      <section className="pt-32 pb-12 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
          STAY STEADFAST
        </div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4">أَثبُت</h1>
        <p className="font-arabic text-lg text-foreground/80 max-w-2xl mx-auto leading-loose">
          بعد «أسلمتُ» أو «عدتُ» — تأتي المرحلة الأصعب والأجمل: أن تبقى.
        </p>
        <p className="font-arabic text-sm text-muted-foreground max-w-xl mx-auto mt-3 leading-loose">
          اثنا عشر محورًا. لا تفتحها كلّها اليوم — واحدٌ يكفي.
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <div className="flex justify-between font-arabic text-sm text-muted-foreground mb-2">
            <span>محاور بدأتها: {done.length} من {AXES.length}</span>
            <span dir="ltr">{pct}%</span>
          </div>
          <div className="h-2 bg-border/50 rounded-full overflow-hidden">
            <div className="h-full bg-gold-gradient transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
          <p className="font-arabic text-xs text-muted-foreground mt-2">
            تقدّمك محفوظ على جهازك وحده — لا يُرسَل إلى أيّ خادم.
          </p>
        </div>

        <ul className="grid md:grid-cols-2 gap-4">
          {AXES.map((a) => {
            const active = done.includes(a.id);
            return (
              <li
                key={a.id}
                className={`rounded-2xl border bg-card p-6 transition-all ${
                  active ? "border-gold/60 shadow-elegant" : "border-border/60"
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h2 className="font-arabic text-xl font-bold text-primary">{a.title}</h2>
                  <button
                    type="button"
                    onClick={() => toggle(a.id)}
                    aria-pressed={active}
                    className={`shrink-0 min-h-11 min-w-11 px-3 rounded-full border font-arabic text-xs transition-colors ${
                      active
                        ? "border-gold bg-gold/15 text-primary"
                        : "border-border hover:border-gold/50"
                    }`}
                  >
                    {active ? "بدأت" : "ابدأ"}
                  </button>
                </div>
                <p className="font-arabic text-sm text-foreground/85 leading-loose">
                  <span className="text-gold">الهدف:</span> {a.goal}
                </p>
                <p className="font-arabic text-sm text-muted-foreground leading-loose mt-1">
                  <span className="text-gold">كيف:</span> {a.how}
                </p>
                {a.to && (
                  <Link
                    to={a.to}
                    className="inline-block mt-3 font-arabic text-sm text-gold hover:underline"
                  >
                    افتح المحتوى ←
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild className="font-arabic">
            <Link to="/new-muslim/plan">خطّة الأيّام الأولى</Link>
          </Button>
          <Button asChild variant="outline" className="font-arabic">
            <Link to="/guidance-session">أحتاج إلى شخصٍ أتحدّث معه</Link>
          </Button>
        </div>

        <div className="mt-8 flex justify-center">
          <ReportButton lang="ar" />
        </div>
      </section>
    </main>
  );
}
