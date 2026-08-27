import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Stories } from "@/components/site/Stories";
import { VideoStories } from "@/components/site/VideoStories";
import { ReportButton } from "@/components/site/ReportButton";
import { ProgressChecklist } from "@/components/site/ProgressChecklist";
import { Heart } from "lucide-react";

const STORY_STEPS = [
  { id: "atheist", label: "قصّة قادم من الإلحاد", hint: "كيف تحوّل من إنكار الخالق إلى اليقين؟" },
  { id: "christian", label: "قصّة قادم من المسيحيّة", hint: "ما الذي غيّر فهمه لعيسى عليه السلام؟" },
  { id: "hindu", label: "قصّة قادم من الهندوسيّة", hint: "رحلة من تعدّد الآلهة إلى التوحيد." },
  { id: "video", label: "شاهد شهادة فيديو واحدة", hint: "صوت صاحب التجربة أصدق من أيّ نصّ." },
  { id: "fear", label: "دوِّن أكبر مخاوفك", hint: "اكتب ما يمنعك — ثمّ اسأل عنه في صفحة الأسئلة." },
  { id: "next", label: "اختر خطوتك التالية", hint: "ابدأ الرحلة أو اطلب مرافقًا يمشي معك." },
];

export const Route = createFileRoute("/stories")({
  head: () => ({
    meta: [
      { title: "قصص من اهتدى — شهادات حقيقيّة | البيّنة" },
      {
        name: "description",
        content:
          "قصص حقيقيّة لأشخاص من خلفيّات مختلفة اعتنقوا الإسلام: كيف بدأت الرحلة، ما الذي غيّرهم، وكيف تجاوزوا الخوف من الخطوة الأولى.",
      },
      { property: "og:title", content: "قصص من اهتدى — شهادات حقيقيّة | البيّنة" },
      { property: "og:description", content: "شهادات حيّة من حول العالم لمن وجدوا الطريق." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/stories" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "هل قصص المهتدين هذه حقيقيّة؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "نعم، جميعها شهادات لأشخاص حقيقيّين من خلفيّات مختلفة، وبعضها مصوَّر بالفيديو بأصواتهم.",
              },
            },
            {
              "@type": "Question",
              name: "كيف تجاوز هؤلاء خوفهم من إخبار الأسرة؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "أغلبهم بدأ بخطوة صغيرة وتدرّج في المصارحة مع دعم مرافق. صفحة «كيف تخبر أسرتك» تعرض خطوات عمليّة لذلك.",
              },
            },
            {
              "@type": "Question",
              name: "ما الخطوة التالية بعد قراءة القصص؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "ابدأ رحلتك المنظّمة عبر صفحة «الرحلة»، أو اطلب مرافقًا يجيب عن أسئلتك خطوة بخطوة.",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: StoriesPage,
});

function StoriesPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-background text-foreground">
      <SiteHeader lang="ar" />

      <section className="max-w-4xl mx-auto px-6 pt-28 pb-10 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold-gradient mb-4">
          <Heart className="w-7 h-7 text-white" />
        </div>
        <h1 className="font-arabic text-3xl md:text-5xl font-bold text-primary mb-3">قصص من اهتدى</h1>
        <p className="font-arabic text-foreground/75 leading-loose max-w-2xl mx-auto">
          لستَ أوّل من وقف على هذا الطريق. هؤلاء جاؤوا من الإلحاد والمسيحيّة والهندوسيّة وغيرها — وكلّ واحد منهم كان
          خائفًا يومًا كما تشعر الآن.
        </p>
      </section>

      <Stories lang="ar" />
      <VideoStories />

      <section className="max-w-3xl mx-auto px-6 pb-12">
        <ProgressChecklist
          track="stories"
          title="تتبّع ما أتممتَه"
          intro="علّم على ما قرأتَه أو شاهدتَه — نحفظ الترتيب في جهازك ونقترح خطوتك التالية."
          items={STORY_STEPS}
          doneHref="/journey"
          doneLabel="ابدأ الرحلة"
        />
      </section>


      <section className="max-w-3xl mx-auto px-6 pb-20">
        <div className="bg-card border border-gold/40 rounded-3xl p-7 text-center shadow-elegant">
          <h2 className="font-arabic text-2xl font-bold text-primary mb-2">وأنت — أين قصّتك؟</h2>
          <p className="font-arabic text-foreground/70 mb-5">ابدأ خطوتك الأولى اليوم، أو تحدّث مع من يرافقك في الطريق.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/journey" className="px-6 py-3 rounded-full bg-gold-gradient text-white font-arabic font-bold">
              ابدأ الرحلة
            </Link>
            <Link to="/buddy-match" className="px-6 py-3 rounded-full border border-gold/50 font-arabic font-bold text-primary">
              اطلب مرافقًا
            </Link>
          </div>
        </div>
      </section>

      <ReportButton />
    </main>
  );
}
