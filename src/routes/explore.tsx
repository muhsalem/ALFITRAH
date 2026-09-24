import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Stories } from "@/components/site/Stories";
import { JesusInIslam } from "@/components/site/JesusInIslam";
import { QuranPlayer } from "@/components/site/QuranPlayer";
import { HadithSection } from "@/components/site/HadithSection";
import { VideoStories } from "@/components/site/VideoStories";
import { TrustedSources } from "@/components/site/TrustedSources";
import { ConvertNow } from "@/components/site/ConvertNow";

export const Route = createFileRoute("/explore")({
  head: () => ({
    meta: [
      { title: "استكشِف الإسلام — قصص، قرآن، حديث · الفرقان" },
      { name: "description", content: "قصص حقيقية لمعتنقي الإسلام، تلاوات قرآنية، أحاديث نبوية، ومكانة عيسى عليه السلام في الإسلام." },
      { property: "og:title", content: "استكشِف الإسلام — الفرقان" },
      { property: "og:description", content: "قصص، قرآن، حديث، وفيديوهات لرحلة اكتشاف هادئة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/explore" }],
  }),
  component: ExplorePage,
});

function ExplorePage() {
  return (
    <main className="min-h-screen bg-background text-foreground" dir="rtl">
      <SiteHeader lang="ar" />
      <section className="pt-32 pb-14 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">EXPLORE</div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4">استكشِف الإسلام</h1>
        <p className="font-arabic text-muted-foreground max-w-2xl mx-auto leading-loose">
          قصص، تلاوات، أحاديث، وشهادات — بلا ضغط، بوتيرتك أنت.
        </p>
        <Link to="/" className="inline-block mt-6 text-sm text-gold hover:underline font-arabic">← عودة للرئيسية</Link>
      </section>

      <Stories lang="ar" />
      <VideoStories lang="ar" />
      <JesusInIslam lang="ar" />
      <QuranPlayer lang="ar" />
      <HadithSection lang="ar" />
      <TrustedSources lang="ar" />
      <ConvertNow lang="ar" />
    </main>
  );
}
