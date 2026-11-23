import { createFileRoute, Link } from "@tanstack/react-router";
import { ReviewedTrustBar } from "@/components/site/ReviewedTrustBar";
import { PageLanguageBar } from "@/components/site/PageLanguageBar";
import { SiteHeader } from "@/components/site/SiteHeader";
import { ProgressChecklist } from "@/components/site/ProgressChecklist";
import { BookOpen, ArrowLeft, CheckCircle2, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/quran-first-time")({
  head: () => ({
    meta: [
      { title: "القرآن لأوّل مرّة — كيف تقرؤه؟ | الفطرة" },
      {
        name: "description",
        content:
          "دليل هادئ لمن يفتح المصحف لأوّل مرّة: من أين تبدأ، ما لا تتوقّعه، وترتيب مقترح لأوّل عشر قراءات مع آداب بسيطة.",
      },
      { property: "og:title", content: "القرآن لأوّل مرّة — كيف تقرؤه؟ | الفطرة" },
      { property: "og:description", content: "من أين تبدأ في القرآن، وكيف تقرؤه دون سوء فهم." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/quran-first-time" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "من أين أبدأ قراءة القرآن لأوّل مرّة؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "ابدأ بسورة الفاتحة ثمّ الإخلاص ثمّ الرحمن، ويمكنك قراءة البقرة في أي وقت. هذا ترتيب تعليمي مقترح، لا ترتيب تعبدي ملزم.",
              },
            },
            {
              "@type": "Question",
              name: "هل يلزم غير المسلم وضوء لقراءة القرآن؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "قراءة ترجمة المعاني المجردة تختلف عن مس المصحف العربي؛ للكتب التي تجمعهما أحكام تفصيلية تُسأل فيها جهة علمية مؤهلة.",
              },
            },
            {
              "@type": "Question",
              name: "لماذا لا يبدو القرآن مرتّبًا زمنيًّا؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "القرآن خطاب هداية متجدّد لا سرد تاريخيّ متسلسل؛ لذلك تتكرّر المعاني وتتنقّل الموضوعات لغرض التثبيت والتذكير.",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: QuranFirstTime,
});

const FIRST_READS = [
  { s: "الفاتحة", n: "١", why: "أمّ الكتاب — دعاء الهداية الذي يُكرّره المسلم كلّ يوم." },
  { s: "الإخلاص", n: "١١٢", why: "تعريف الله في أربع آيات: أحد، صمد، لم يلد ولم يولد." },
  { s: "الرحمن", n: "٥٥", why: "نِعَم الله المتتابعة وسؤال متكرّر يهزّ القلب." },
  { s: "يوسف", n: "١٢", why: "قصّة كاملة متماسكة — أجمل مدخل قصصيّ." },
  { s: "مريم", n: "١٩", why: "مريم وعيسى عليهما السلام كما يذكرهما القرآن." },
  { s: "الكهف", n: "١٨", why: "أربع قصص عن الإيمان والمال والعلم والسلطة." },
  { s: "لقمان", n: "٣١", why: "وصايا أب لابنه — أخلاق الإسلام في صفحة." },
  { s: "الحجرات", n: "٤٩", why: "قواعد التعامل بين الناس: الغيبة، الظنّ، التقوى لا النسب." },
  { s: "الملك", n: "٦٧", why: "تأمّل في الكون ودعوة صريحة للتفكير." },
  { s: "البقرة", n: "٢", why: "أطول سورة؛ يمكنك قراءتها تدريجيًا في أي وقت، وليس تأخيرها شرطًا." },
];

const EXPECT = [
  "القرآن ليس مرتّبًا زمنيًّا كسِيَر الأنبياء؛ هو خطاب متجدّد لا سرد تاريخيّ متسلسل.",
  "ترجمة المعاني اجتهاد بشري، وليست النص القرآني العربي؛ قد تختلف دقتها. اختر ترجمة معروفة المترجم والناشر، واستعن بتفسير مناسب ومعلّم مؤهل.",
  "بعض الآيات لها سياق نزول؛ لا تحكم على آية مقتطعة دون سابقها ولاحقها.",
  "التكرار مقصود — للتثبيت والتذكير، لا لضعف في التأليف.",
];

const ADAB = [
  "ابدأ بنيّة صادقة: «اللهمّ إن كان هذا حقًّا فاهدني إليه».",
  "اقرأ في مكان هادئ ووقت تصفو فيه، ولو عشر دقائق.",
  "ميّز بين ترجمة المعاني المجردة والمصحف العربي؛ لأحكام مس المصحف والكتب التي تجمع النص والترجمة تفصيل يُسأل فيه عالم مؤهل.",
  "دوّن سؤالك بدل أن تتوقّف عنده — واسأله لاحقًا.",
];

function QuranFirstTime() {
  return (
    <main dir="rtl" className="min-h-screen bg-background text-foreground">
      <SiteHeader lang="ar" />

      <section className="max-w-3xl mx-auto px-6 pt-28 pb-16">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold-gradient mb-4">
            <BookOpen className="w-7 h-7 text-white" />
          </div>
          <h1 className="font-arabic text-3xl md:text-5xl font-bold text-primary mb-3">القرآن لأوّل مرّة</h1>
          <p className="font-arabic text-foreground/75 leading-loose">
            تفتح المصحف ولا تعرف من أين تبدأ؟ هذه صفحة قصيرة تُجنّبك أشهر أخطاء القراءة الأولى.
          </p>
        </div>

        <div className="mb-8">
          <ProgressChecklist
            track="quran-first-time"
            title="تقدّمك في القراءة الأولى"
            intro="علّم على كلّ سورة أتممتها — يُحفظ الترتيب في جهازك، ونقترح عليك الخطوة التالية."
            items={FIRST_READS.map((r) => ({
              id: `s-${r.n}`,
              label: `سورة ${r.s} (${r.n})`,
              hint: r.why,
            }))}
            doneHref="/learning-path"
            doneLabel="انتقل إلى مسار التعلّم"
          />
        </div>

        <div className="bg-card border border-border/60 rounded-3xl p-7 shadow-elegant mb-8">
          <h2 className="font-arabic text-2xl font-bold text-primary mb-4">عشر قراءات مقترحة — ترتيب غير ملزم</h2>
          <ol className="space-y-3">
            {FIRST_READS.map((r, i) => (
              <li key={r.s} className="flex gap-3 items-start">
                <span className="shrink-0 w-7 h-7 rounded-full bg-gold/15 text-gold text-xs font-bold grid place-items-center mt-0.5">
                  {i + 1}
                </span>
                <div>
                  <div className="font-arabic font-bold text-primary">
                    سورة {r.s} <span className="text-xs text-muted-foreground">({r.n})</span>
                  </div>
                  <p className="font-arabic text-sm text-foreground/70 leading-relaxed">{r.why}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mb-8">
          <div className="bg-card border border-border/60 rounded-3xl p-6">
            <h2 className="font-arabic text-xl font-bold text-primary mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-gold" /> ما لا تتوقّعه
            </h2>
            <ul className="space-y-2.5">
              {EXPECT.map((e) => (
                <li key={e} className="font-arabic text-sm text-foreground/75 leading-relaxed">— {e}</li>
              ))}
            </ul>
          </div>
          <div className="bg-card border border-border/60 rounded-3xl p-6">
            <h2 className="font-arabic text-xl font-bold text-primary mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-gold" /> آداب بسيطة
            </h2>
            <ul className="space-y-2.5">
              {ADAB.map((e) => (
                <li key={e} className="font-arabic text-sm text-foreground/75 leading-relaxed">— {e}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          <Link to="/resources" className="group p-5 rounded-2xl border border-border/60 bg-card hover:border-gold/60 transition-all">
            <div className="font-arabic font-bold text-primary mb-1">استمع للقرآن</div>
            <p className="font-arabic text-sm text-foreground/70">تلاوات مع ترجمة بلغتك.</p>
            <ArrowLeft className="w-4 h-4 text-gold mt-2 group-hover:-translate-x-1 transition-transform" />
          </Link>
          <Link to="/glossary" className="group p-5 rounded-2xl border border-border/60 bg-card hover:border-gold/60 transition-all">
            <div className="font-arabic font-bold text-primary mb-1">المعجم</div>
            <p className="font-arabic text-sm text-foreground/70">معنى المصطلحات التي ستقابلها.</p>
            <ArrowLeft className="w-4 h-4 text-gold mt-2 group-hover:-translate-x-1 transition-transform" />
          </Link>
          <Link to="/questions" className="group p-5 rounded-2xl border border-border/60 bg-card hover:border-gold/60 transition-all">
            <div className="font-arabic font-bold text-primary mb-1">عندي سؤال</div>
            <p className="font-arabic text-sm text-foreground/70">آية أشكلت عليك؟ اسأل هنا.</p>
            <ArrowLeft className="w-4 h-4 text-gold mt-2 group-hover:-translate-x-1 transition-transform" />
          </Link>
        </div>
        <ReviewedTrustBar slug="quran-first-time" />
        <PageLanguageBar path="/quran-first-time" />
      </section>

    </main>
  );
}
