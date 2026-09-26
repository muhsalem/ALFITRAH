import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { CompanionPanel } from "@/components/site/CompanionPanel";
import { TrustBar } from "@/components/site/TrustBar";
import { PageLanguageBar } from "@/components/site/PageLanguageBar";
import { COMPANION_LOCALES, tc, type CompanionLocale } from "@/lib/companions-i18n";

export const Route = createFileRoute("/companions")({
  head: () => ({
    meta: [
      { title: "تحدَّث إلى مرافق — مرافقة بشريّة · الفرقان" },
      {
        name: "description",
        content:
          "مرافقون حقيقيّون مسجّلون بـ١٢ لغة: أسئلة غير المسلم، الشبهات، مقارنة الأديان، الصلاة، الأسرة — تواصل آمن وبلا ضغط.",
      },
      { property: "og:title", content: "تحدَّث إلى مرافق — الفرقان" },
      { property: "og:description", content: "لست وحدك: مرافقة بشريّة تجيبك وتمشي معك خطوة بخطوة، بلغتك." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/companions" }],
  }),
  component: CompanionsPage,
});

function CompanionsPage() {
  const [locale, setLocale] = useState<CompanionLocale>("ar");
  const meta = COMPANION_LOCALES.find((l) => l.id === locale) ?? COMPANION_LOCALES[0];
  if (!meta) return null;
  const isAr = locale === "ar";

  return (
    <main className="min-h-screen bg-background text-foreground" dir={meta.dir}>
      <SiteHeader lang={isAr ? "ar" : "en"} />
      <PageLanguageBar path="/companions" lang={isAr ? "ar" : "en"} />
      <section className="pt-32 pb-12 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">COMPANIONS</div>
        <h1 className={`text-4xl md:text-6xl font-bold text-primary mb-4 ${isAr ? "font-arabic" : ""}`}>
          {tc("pageTitle", locale)}
        </h1>
        <p className={`text-muted-foreground max-w-2xl mx-auto leading-loose ${isAr ? "font-arabic" : ""}`}>
          {tc("pageIntro", locale)}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2" role="group" aria-label="Language">
          {COMPANION_LOCALES.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setLocale(l.id)}
              aria-pressed={l.id === locale}
              className={`text-xs rounded-full border px-3 py-1 transition ${
                l.id === locale
                  ? "border-gold text-gold bg-gold/10"
                  : "border-border/60 text-muted-foreground hover:text-gold hover:border-gold/50"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <Link to="/" className="inline-block mt-6 text-sm text-gold hover:underline font-arabic">
          ← عودة للرئيسية
        </Link>
      </section>

      <CompanionPanel lang={locale} />
      <div className="px-6 pb-16">
        <TrustBar path="/companions" lang={isAr ? "ar" : "en"} />
      </div>
      <SiteFooter lang="ar" />
    </main>
  );
}
