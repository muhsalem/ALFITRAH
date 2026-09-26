import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { PrayerGuide } from "@/components/site/PrayerGuide";
import { PrayerTimes } from "@/components/site/PrayerTimes";
import { FiqhDisclaimer } from "@/components/site/FiqhDisclaimer";
import { ConvertNow } from "@/components/site/ConvertNow";
import { TrustBar } from "@/components/site/TrustBar";
import { CompanionPanel } from "@/components/site/CompanionPanel";
import { StageProgress } from "@/components/site/StageProgress";
import { PageLanguageBar } from "@/components/site/PageLanguageBar";

export const Route = createFileRoute("/prayer")({
  head: () => ({
    meta: [
      { title: "كيف أُصلّي؟ دليل الوضوء والصلاة · الفرقان" },
      { name: "description", content: "دليل بصري خطوة بخطوة للوضوء والصلاة والغُسْل — للمسلم الجديد وللمتعلّم." },
      { property: "og:title", content: "دليل الصلاة والوضوء — الفرقان" },
      { property: "og:description", content: "٥ دقائق تكفيك لتتعلّم الصلاة والوضوء بشكل صحيح." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/prayer" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "كيف أُصلّي وأتوضّأ",
          description: "دليل خطوة بخطوة للوضوء والصلاة في الإسلام.",
          inLanguage: "ar",
        }),
      },
    ],
  }),
  component: PrayerPage,
});

function PrayerPage() {
  return (
    <main className="min-h-screen bg-background text-foreground" dir="rtl">
      <SiteHeader lang="ar" />
      <PageLanguageBar path="/prayer" />
      <section className="pt-32 pb-14 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">SALAH</div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4">دليل الصلاة والوضوء</h1>
        <p className="font-arabic text-muted-foreground max-w-2xl mx-auto leading-loose">
          الطهارة والصلاة — بطريقة بسيطة، مصوّرة، ومختصرة.
        </p>
        <Link to="/new-muslim-hub" className="inline-block mt-6 text-sm text-gold hover:underline font-arabic">
          ← دليل المسلم الجديد
        </Link>
      </section>

      <StageProgress lang="ar" />
      <PrayerGuide lang="ar" />
      <PrayerTimes />
      <FiqhDisclaimer lang="ar" />
      <CompanionPanel lang="ar" topic="worship" compact />
      <div className="px-6 pb-16">
        <TrustBar path="/prayer" lang="ar" />
      </div>
      <ConvertNow lang="ar" />
    </main>
  );
}
