import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { AfterShahada } from "@/components/site/AfterShahada";
import { PillarsOfFaith } from "@/components/site/PillarsOfFaith";
import { PrayerGuide } from "@/components/site/PrayerGuide";
import { MuslimJourney } from "@/components/site/MuslimJourney";
import { NewMuslimBundle } from "@/components/site/NewMuslimBundle";
import { GiftBox } from "@/components/site/GiftBox";
import { NewMuslimDownloads } from "@/components/site/NewMuslimDownloads";
import { DeviantSects } from "@/components/site/DeviantSects";
import { Community } from "@/components/site/Community";
import { BeginnerSchedule } from "@/components/site/BeginnerSchedule";
import { NextSteps } from "@/components/site/NextSteps";
import { LiveDawah } from "@/components/site/LiveDawah";
import { ConvertNow } from "@/components/site/ConvertNow";

export const Route = createFileRoute("/new-muslim-hub")({
  head: () => ({
    meta: [
      { title: "دليل المسلم الجديد — الخطوات الأولى · الفرقان" },
      { name: "description", content: "بعد الشهادة: أركان الإيمان، الصلاة، الوضوء، برنامج 40 يومًا، هدية مجانية، ودعمٌ حيّ." },
      { property: "og:title", content: "دليل المسلم الجديد — الفرقان" },
      { property: "og:description", content: "خطواتك الأولى في الإسلام، بلا تعقيد وبلا وحدة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/new-muslim-hub" }],
  }),
  component: NewMuslimHub,
});

function NewMuslimHub() {
  return (
    <main className="min-h-screen bg-background text-foreground" dir="rtl">
      <SiteHeader lang="ar" />
      <section className="pt-32 pb-14 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">WELCOME HOME</div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4">دليل المسلم الجديد</h1>
        <p className="font-arabic text-muted-foreground max-w-2xl mx-auto leading-loose">
          خطواتك الأولى — بلطف، وبترتيب، ومعك في كلّ لحظة.
        </p>
        <Link to="/" className="inline-block mt-6 text-sm text-gold hover:underline font-arabic">← عودة للرئيسية</Link>
      </section>

      <AfterShahada lang="ar" />

      <section className="py-16 px-6 bg-gold-gradient/10 border-y border-gold/30">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-[10px] tracking-[0.4em] font-display text-gold uppercase mb-4">الخطوة التالية</div>
          <h3 className="font-arabic text-3xl md:text-4xl font-bold text-primary mb-4">
            سجّل في برنامج 40 يومًا — نُرافقك كلّ يوم
          </h3>
          <Link
            to="/new-muslim/plan"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold-gradient text-white font-arabic font-bold text-lg hover:shadow-glow transition"
          >
            ابدأ الرحلة الآن ←
          </Link>
        </div>
      </section>

      <PillarsOfFaith lang="ar" />
      <PrayerGuide lang="ar" />
      <BeginnerSchedule lang="ar" />
      <MuslimJourney lang="ar" />
      <NewMuslimBundle lang="ar" />
      <GiftBox lang="ar" />
      <NewMuslimDownloads lang="ar" />
      <Community lang="ar" />
      <NextSteps lang="ar" />
      <LiveDawah lang="ar" />
      <DeviantSects lang="ar" />
      <ConvertNow lang="ar" />
    </main>
  );
}
