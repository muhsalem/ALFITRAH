import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { DeepDoubts } from "@/components/site/DeepDoubts";
import { DawahQuiz } from "@/components/site/DawahQuiz";
import { PreConversionFAQ } from "@/components/site/PreConversionFAQ";
import { Compare } from "@/components/site/Compare";
import { ForYourBackground } from "@/components/site/ForYourBackground";
import { Proofs } from "@/components/site/Proofs";
import { SensitiveTopics } from "@/components/site/SensitiveTopics";
import { ConvertNow } from "@/components/site/ConvertNow";
import { TrustBar } from "@/components/site/TrustBar";
import { CompanionPanel } from "@/components/site/CompanionPanel";
import { StageProgress } from "@/components/site/StageProgress";

export const Route = createFileRoute("/questions")({
  head: () => ({
    meta: [
      { title: "أسئلة وشُبهات — إجابات صادقة · الفرقان" },
      { name: "description", content: "شُبهات شائعة، مخاوف حقيقية قبل الشهادة، ومقارنات صادقة بين الإسلام والأديان والفلسفات الأخرى." },
      { property: "og:title", content: "أسئلة وشُبهات — الفرقان" },
      { property: "og:description", content: "إجابات هادئة، مدروسة، وبلا مواعظ لأصعب الأسئلة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/questions" }],
  }),
  component: QuestionsPage,
});

function QuestionsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground" dir="rtl">
      <SiteHeader lang="ar" />
      <section className="pt-32 pb-14 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">HONEST ANSWERS</div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4">أسئلة وشُبهات</h1>
        <p className="font-arabic text-muted-foreground max-w-2xl mx-auto leading-loose">
          كلّ سؤالٍ يستحقّ جوابًا صادقًا. لا نُخفي شيئًا.
        </p>
        <Link to="/" className="inline-block mt-6 text-sm text-gold hover:underline font-arabic">← عودة للرئيسية</Link>
      </section>

      <StageProgress lang="ar" />
      <DawahQuiz />
      <DeepDoubts lang="ar" />
      <PreConversionFAQ lang="ar" />
      <ForYourBackground lang="ar" />
      <Compare lang="ar" />
      <Proofs lang="ar" />
      <SensitiveTopics lang="ar" />
      <CompanionPanel lang="ar" topic="doubts" compact />
      <div className="px-6 pb-16">
        <TrustBar path="/questions" lang="ar" />
      </div>
      <ConvertNow lang="ar" />
    </main>
  );
}
