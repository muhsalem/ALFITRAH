import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/button";
import { TrustBar } from "@/components/site/TrustBar";
import { CompanionPanel } from "@/components/site/CompanionPanel";
import { StageProgress } from "@/components/site/StageProgress";
import { PageLanguageBar } from "@/components/site/PageLanguageBar";

export const Route = createFileRoute("/return-to-allah")({
  head: () => ({
    meta: [
      { title: "عدتُ إلى الله — بابٌ لا يُغلق · الفرقان" },
      {
        name: "description",
        content:
          "لمن ترك الصلاة أو ابتعد أو أثقلته الذنوب: معنى التوبة، كيف تبدأ بخطوة واحدة، وماذا تفعل إذا تعثّرت — بلا اعترافٍ ولا تأنيب.",
      },
      { property: "og:title", content: "عدتُ إلى الله — الفرقان" },
      {
        property: "og:description",
        content: "يمكنك أن تبدأ من جديد. خطوة واحدة اليوم تكفي.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/return-to-allah" }],
  }),
  component: ReturnPage,
});

const TOPICS = [
  {
    t: "رحمة الله أوسع ممّا تظنّ",
    b: "لا تقِس رحمة الله بمقاييس الناس. هو الذي يفرح بتوبتك أشدّ من فرح رجلٍ وجد راحلته في الصحراء بعد أن أيقن بالهلاك.",
    v: "قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ",
    r: "الزمر ٥٣",
  },
  {
    t: "ما التوبة أصلًا؟",
    b: "ليست طقسًا ولا اعترافًا أمام أحد. هي أن تُقلع عن الذنب، وتندم عليه، وتعزم ألّا تعود، وتردّ الحقّ لصاحبه إن كان لأحدٍ عليك حقّ. لا وسيط ولا كاهن.",
  },
  {
    t: "كيف أتوب الآن؟",
    b: "في هذه اللحظة: قل بقلبك «اللهمّ إنّي أتوب إليك». ثم اختر معصيةً واحدة تتركها اليوم، وطاعةً واحدة تبدأ بها. لا تحاول إصلاح كلّ شيء دفعةً واحدة.",
  },
  {
    t: "وإذا عدتُ إلى الذنب؟",
    b: "تتوب مرّة أخرى. التوبة ليست عقدًا يُفسخ بأوّل خطأ. الذي يُهلكك ليس السقوط، بل قرارك أن تبقى على الأرض.",
    v: "«التائب من الذنب كمن لا ذنب له»",
    r: "ابن ماجه",
  },
  {
    t: "كيف أبدأ الصلاة بعد انقطاع؟",
    b: "ابدأ بفرضٍ واحد في اليوم — الفجر أو المغرب — لأسبوع كامل، ثم أضف الثاني. الصلاة صلة، والصلة تُبنى ولا تُقتحم.",
  },
  {
    t: "كيف أعود إلى القرآن؟",
    b: "صفحة واحدة يوميًّا، أو دقيقتان استماعًا في الطريق. لا تفتح المصحف بنيّة الختمة، بل بنيّة الأنس.",
  },
  {
    t: "كيف أبني عادةً تثبت؟",
    b: "اربط العمل بموعدٍ ثابت ومكانٍ ثابت، واجعله صغيرًا جدًّا في البداية بحيث يصعب أن تعتذر عنه. القليل الدائم خيرٌ من الكثير المنقطع.",
  },
  {
    t: "كيف أتخلّص من اليأس؟",
    b: "اليأس ليس تواضعًا، بل ظنٌّ سيّئ بالله. وسوسة «فات الأوان» لا تأتي من إيمانك. لو كان الباب مغلقًا ما وُفّقت لأن تبحث عنه الآن.",
  },
];

const FIRST_STEPS = [
  "أصلّي فرضًا واحدًا اليوم",
  "أستمع إلى صفحة من القرآن",
  "أستغفر مئة مرّة",
  "أترك معصيةً واحدة بعينها",
  "أُصلح علاقةً قطعتُها",
];

function ReturnPage() {
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <main id="main-content" tabIndex={-1} dir="rtl" className="min-h-dvh bg-background text-foreground">
      <SiteHeader lang="ar" />
      <PageLanguageBar path="/return-to-allah" />

      <section className="pt-32 pb-12 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
          RETURN TO GOD
        </div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4">
          عدتُ إلى الله
        </h1>
        <p className="font-arabic text-lg text-foreground/80 max-w-2xl mx-auto leading-loose">
          يمكنك أن تبدأ من جديد — الآن، وبلا شروطٍ مسبقة.
        </p>
        <p className="font-arabic text-sm text-muted-foreground max-w-xl mx-auto mt-3 leading-loose">
          لن نسألك عن ذنبك، ولن نطلب منك أن تُخبر أحدًا. هذه صفحةٌ بينك وبين ربّك.
        </p>
      </section>

      {/* One step */}
      <section className="max-w-2xl mx-auto px-6 py-14">
        <div className="bg-card border border-gold/40 rounded-3xl p-7 md:p-9 shadow-elegant">
          <h2 className="font-arabic text-2xl font-bold text-primary mb-2">خطوة واحدة اليوم</h2>
          <p className="font-arabic text-sm text-muted-foreground mb-6">
            لا نريد منك برنامجًا مثاليًّا. اختر شيئًا واحدًا فقط — واتركه يكبر وحده.
          </p>
          <div className="space-y-2.5">
            {FIRST_STEPS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setPicked(s)}
                aria-pressed={picked === s}
                className={`w-full text-start p-4 rounded-2xl border-2 font-arabic transition-all min-h-11 ${
                  picked === s
                    ? "border-gold bg-gold/10 text-primary shadow-glow"
                    : "border-border hover:border-gold/50 hover:bg-gold/5"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          {picked && (
            <div className="mt-6 p-5 rounded-2xl bg-secondary/40 border border-border/60" aria-live="polite">
              <p className="font-arabic text-foreground/85 leading-loose">
                جميل. اليوم فقط: <strong className="text-primary">{picked}</strong>. لا تفكّر في
                الغد، ولا تحاسب نفسك على الماضي.
              </p>
              <div className="flex flex-wrap gap-3 mt-4">
                <Button asChild className="font-arabic">
                  <Link to="/prayer">كيف أصلّي؟</Link>
                </Button>
                <Button asChild variant="outline" className="font-arabic">
                  <Link to="/steadfast">برنامج «أثبت»</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Topics */}
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <div className="grid gap-4">
          {TOPICS.map((t) => (
            <article
              key={t.t}
              className="rounded-2xl border border-border/60 bg-card p-6 md:p-8 hover:border-gold/50 transition-colors"
            >
              <h2 className="font-arabic text-xl md:text-2xl font-bold text-primary mb-3">{t.t}</h2>
              <p className="font-arabic leading-loose text-foreground/85">{t.b}</p>
              {t.v && (
                <blockquote className="mt-4 pt-4 border-t border-border/50">
                  <p className="font-arabic text-gold leading-loose">﴿{t.v}﴾</p>
                  <cite className="font-arabic text-xs text-muted-foreground not-italic">{t.r}</cite>
                </blockquote>
              )}
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild variant="outline" className="font-arabic">
            <Link to="/glossary/$term" params={{ term: "tawbah" }}>معنى «التوبة» في المعجم</Link>
          </Button>
          <Button asChild variant="outline" className="font-arabic">
            <Link to="/guidance-session">أحتاج إلى شخصٍ أتحدّث معه</Link>
          </Button>
        </div>

        <TrustBar path="/return-to-allah" lang="ar" />
      </section>

      <StageProgress lang="ar" />
      <CompanionPanel lang="ar" topic="new-muslim" compact />
    </main>
  );
}
