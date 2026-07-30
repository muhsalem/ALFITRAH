import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { DawahQuiz } from "@/components/site/DawahQuiz";
import { ConvertNow } from "@/components/site/ConvertNow";

export const Route = createFileRoute("/ask")({
  head: () => ({
    meta: [
      { title: "اسأل عن الإسلام — مسارٌ مخصّص بثلاثة أسئلة · البيّنة" },
      {
        name: "description",
        content:
          "نموذج أسئلة دعويّ لغير المسلمين: ثلاثة أسئلة قصيرة تُعطيك خطوات عمليّة وروابط تناسب خلفيتك وسؤالك.",
      },
      { property: "og:title", content: "اسأل عن الإسلام — البيّنة" },
      {
        property: "og:description",
        content: "ثلاثة أسئلة… ومسارٌ واضح خطوة بخطوة يناسب خلفيتك وأكبر ما يمنعك.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/ask" }],
  }),
  component: AskPage,
});

function AskPage() {
  return (
    <main className="min-h-screen bg-background text-foreground" dir="rtl">
      <SiteHeader lang="ar" />
      <section className="pt-32 pb-10 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
          START HERE
        </div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4">
          اسأل — ونُرشدك خطوة بخطوة
        </h1>
        <p className="font-arabic text-muted-foreground max-w-2xl mx-auto leading-loose">
          بلا تسجيل، وبلا ضغط، وبلا أحكام. فقط ثلاثة أسئلة.
        </p>
        <Link to="/" className="inline-block mt-6 text-sm text-gold hover:underline font-arabic">
          ← عودة للرئيسية
        </Link>
      </section>

      <DawahQuiz />
      <ConvertNow lang="ar" />
    </main>
  );
}
