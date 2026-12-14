import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { TrustBar } from "@/components/site/TrustBar";
import { ShareBar } from "@/components/site/ShareBar";
import type { TranslationTrust } from "@/lib/page-translations";

export type DocSection = {
  heading: string;
  body?: string[];
  list?: string[];
};

/**
 * Shared long-form policy/guide page shell (Arabic-first), with a semantic
 * heading hierarchy, a single <main> landmark and the content trust bar.
 */
export function DocPage({
  eyebrow,
  title,
  intro,
  sections,
  footer,
  path,
  lang = "ar",
  reviewTrust,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: DocSection[];
  footer?: ReactNode;
  path: string;
  lang?: "ar" | "en";
  reviewTrust?: TranslationTrust | null;
}) {
  const isAr = lang === "ar";
  const font = isAr ? "font-arabic" : "font-display";

  return (
    <div dir={isAr ? "rtl" : "ltr"} className="min-h-screen bg-background">
      <SiteHeader lang={lang} />
      <main id="main-content" className="pt-28 pb-24 px-6">
        <header className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4">{eyebrow}</p>
          <h1 className={`${font} text-4xl md:text-5xl font-bold text-primary mb-5 text-balance leading-tight`}>
            {title}
          </h1>
          <p className={`${font} text-base md:text-lg text-foreground/75 leading-loose`}>{intro}</p>
        </header>

        <div className="max-w-3xl mx-auto space-y-10">
          {sections.map((s, i) => (
            <section key={i} aria-labelledby={`sec-${i}`}>
              <h2 id={`sec-${i}`} className={`${font} text-xl md:text-2xl font-bold text-foreground mb-3`}>
                {s.heading}
              </h2>
              {s.body?.map((p, j) => (
                <p key={j} className={`${font} text-foreground/80 leading-loose mb-3`}>
                  {p}
                </p>
              ))}
              {s.list && (
                <ul className={`${font} space-y-2 ${isAr ? "pr-5" : "pl-5"} list-disc marker:text-gold text-foreground/80 leading-loose`}>
                  {s.list.map((li, j) => (
                    <li key={j}>{li}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {footer && <div className="max-w-3xl mx-auto mt-12">{footer}</div>}

        <ShareBar title={title} lang={lang} />

        <TrustBar path={path} lang={lang} reviewTrust={reviewTrust} />
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
