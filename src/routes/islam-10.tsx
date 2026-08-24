import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";

export const Route = createFileRoute("/islam-10")({
  head: () => ({
    meta: [
      { title: "الإسلام في ١٠ دقائق — عشر شاشات هادئة · البيّنة" },
      {
        name: "description",
        content:
          "تجربة تفاعليّة من عشر شاشات: فكرة واحدة في كلّ شاشة — من خلق الكون؟ لماذا نحن هنا؟ من هو الله؟ من هو محمد ﷺ؟ وماذا بعد الموت؟",
      },
      { property: "og:title", content: "الإسلام في ١٠ دقائق — البيّنة" },
      {
        property: "og:description",
        content: "عشر شاشات، فكرة واحدة في كلٍّ منها، ثم تختار وجهتك بنفسك.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/islam-10" }],
  }),
  component: TenMinutes,
});

type Slide = { n: string; title: string; body: string; verse?: string; ref?: string };

const SLIDES: Slide[] = [
  {
    n: "١",
    title: "أنت هنا لسبب",
    body: "لم تفتح هذه الصفحة صدفة. سؤالٌ ما يشتغل في داخلك منذ زمن. لن نضغط عليك — فقط عشر شاشات هادئة.",
  },
  {
    n: "٢",
    title: "من خلق هذا الكون؟",
    body: "كلّ ما حولك بدأ في لحظة، ويسير بقوانين دقيقة. الشيء الذي بدأ يحتاج من بدأه، والنظام يحتاج من نظّمه.",
    verse: "أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ",
    ref: "الطور ٣٥",
  },
  {
    n: "٣",
    title: "ما الغاية من وجودك؟",
    body: "إذا كانت الحياة صدفة، فلا معنى للعدل ولا للألم ولا للحبّ. أمّا إذا كان لك خالق، فلوجودك غاية: أن تعرفه.",
    verse: "أَفَحَسِبْتُمْ أَنَّمَا خَلَقْنَاكُمْ عَبَثًا",
    ref: "المؤمنون ١١٥",
  },
  {
    n: "٤",
    title: "من هو الله؟",
    body: "واحدٌ لا شريك له، لم يلد ولم يولد، ليس كمثله شيء. لا صورة له ولا وسيط بينك وبينه — تدعوه مباشرةً بلغتك.",
    verse: "قُلْ هُوَ اللَّهُ أَحَدٌ",
    ref: "الإخلاص ١",
  },
  {
    n: "٥",
    title: "لماذا أرسل الأنبياء؟",
    body: "لأنّ العقل وحده لا يعرف تفاصيل ما يرضي الخالق. فأرسل رسلًا من البشر — نوحًا وإبراهيم وموسى وعيسى ومحمدًا — برسالة واحدة: اعبدوا الله وحده.",
  },
  {
    n: "٦",
    title: "من هو محمد ﷺ؟",
    body: "رجلٌ عُرف بالصدق والأمانة قبل النبوّة، عاش فقيرًا وحُوصر وأُوذي، ولم يطلب مُلكًا ولا مالًا. آخر الأنبياء، وسيرته موثّقةٌ بتفاصيلها.",
  },
  {
    n: "٧",
    title: "ما القرآن؟",
    body: "كلام الله المنزَّل عليه في ٢٣ سنة، محفوظٌ بلفظه العربيّ لم يتغيّر حرفٌ منه. ما تقرأه بلغتك ترجمة للمعاني لا للقرآن نفسه.",
    verse: "إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ",
    ref: "الحجر ٩",
  },
  {
    n: "٨",
    title: "ماذا يعني «الإسلام»؟",
    body: "من الجذر نفسه الذي منه «السلام»: أن تُسلّم أمرك لخالقك فتطمئنّ. ليس انتماءً لعرقٍ ولا لثقافة — نصف مسلمي العالم لا يتكلّمون العربيّة.",
  },
  {
    n: "٩",
    title: "ماذا بعد الموت؟",
    body: "الموت ليس نهاية بل انتقال. يومٌ يقوم فيه العدل التامّ: لا مظلومٌ يضيع حقّه، ولا ذرّة خيرٍ تُهدر.",
    verse: "فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ",
    ref: "الزلزلة ٧",
  },
  {
    n: "١٠",
    title: "أين تريد أن تذهب الآن؟",
    body: "لا نطلب منك قرارًا اليوم. اختر ما يناسبك — والباب يبقى مفتوحًا متى عدت.",
  },
];

const EXITS = [
  { to: "/questions", label: "لديّ أسئلة" },
  { to: "/resources", label: "أريد قراءة القرآن" },
  { to: "/explore", label: "أريد معرفة المزيد" },
  { to: "/ask", label: "أفكّر في الإسلام" },
];

function TenMinutes() {
  const [i, setI] = useState(0);
  const s = SLIDES[i]!;
  const last = i === SLIDES.length - 1;
  const progress = Math.round(((i + 1) / SLIDES.length) * 100);

  return (
    <main id="main-content" tabIndex={-1} dir="rtl" className="min-h-dvh bg-background text-foreground">
      <SiteHeader lang="ar" />

      <section className="max-w-2xl mx-auto px-6 pt-28 pb-20">
        <div className="text-center mb-8">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-3 uppercase">
            ISLAM IN 10 MINUTES
          </div>
          <h1 className="font-arabic text-3xl md:text-5xl font-bold text-primary">
            الإسلام في ١٠ دقائق
          </h1>
        </div>

        <div className="mb-6" aria-hidden="true">
          <div className="h-1.5 bg-border/50 rounded-full overflow-hidden">
            <div
              className="h-full bg-gold-gradient transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <article
          aria-live="polite"
          className="bg-card border border-border/60 rounded-3xl p-8 md:p-12 shadow-elegant min-h-[22rem] flex flex-col justify-center text-center"
        >
          <div className="font-display text-6xl text-gold/25 mb-4">{s.n}</div>
          <h2 className="font-arabic text-2xl md:text-3xl font-bold text-primary mb-4">
            {s.title}
          </h2>
          <p className="font-arabic text-lg leading-loose text-foreground/85">{s.body}</p>
          {s.verse && (
            <blockquote className="mt-6 pt-6 border-t border-border/50">
              <p className="font-arabic text-xl text-gold leading-loose">﴿{s.verse}﴾</p>
              <cite className="font-arabic text-xs text-muted-foreground not-italic">{s.ref}</cite>
            </blockquote>
          )}
        </article>

        {last ? (
          <div className="grid sm:grid-cols-2 gap-3 mt-7">
            {EXITS.map((e) => (
              <Link
                key={e.to}
                to={e.to}
                className="p-5 rounded-2xl border border-border/60 bg-card font-arabic text-primary font-bold text-center hover:border-gold/60 hover:shadow-elegant transition-all"
              >
                {e.label}
              </Link>
            ))}
          </div>
        ) : null}

        <div className="flex items-center justify-between mt-7">
          <Button
            variant="ghost"
            disabled={i === 0}
            onClick={() => setI(Math.max(0, i - 1))}
            className="gap-2 font-arabic"
          >
            <ArrowRight className="w-4 h-4" /> السابق
          </Button>
          <span className="font-arabic text-xs text-muted-foreground">
            {i + 1} / {SLIDES.length}
          </span>
          {last ? (
            <Button variant="outline" onClick={() => setI(0)} className="gap-2 font-arabic">
              <RotateCcw className="w-4 h-4" /> من البداية
            </Button>
          ) : (
            <Button onClick={() => setI(i + 1)} className="gap-2 font-arabic">
              التالي <ArrowLeft className="w-4 h-4" />
            </Button>
          )}
        </div>
      </section>
    </main>
  );
}
