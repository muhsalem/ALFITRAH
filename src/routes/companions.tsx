import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { CompanionPanel } from "@/components/site/CompanionPanel";

export const Route = createFileRoute("/companions")({
  head: () => ({
    meta: [
      { title: "تحدَّث إلى مرافق — مرافقة بشريّة · البيّنة" },
      {
        name: "description",
        content:
          "مرافقون حقيقيّون مسجّلون: أسئلة غير المسلم، الشبهات، مقارنة الأديان، الصلاة، الأسرة — تواصل آمن وبلا ضغط.",
      },
      { property: "og:title", content: "تحدَّث إلى مرافق — البيّنة" },
      { property: "og:description", content: "لست وحدك: مرافقة بشريّة تجيبك وتمشي معك خطوة بخطوة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/companions" }],
  }),
  component: CompanionsPage,
});

function CompanionsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground" dir="rtl">
      <SiteHeader lang="ar" />
      <section className="pt-32 pb-12 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">COMPANIONS</div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4">تحدَّث إلى مرافق</h1>
        <p className="font-arabic text-muted-foreground max-w-2xl mx-auto leading-loose">
          سؤالك يستحقّ إنسانًا يسمعه. اختر المرافق المناسب لموضوعك ولغتك.
        </p>
        <Link to="/" className="inline-block mt-6 text-sm text-gold hover:underline font-arabic">
          ← عودة للرئيسية
        </Link>
      </section>

      <CompanionPanel lang="ar" />
      <SiteFooter lang="ar" />
    </main>
  );
}
