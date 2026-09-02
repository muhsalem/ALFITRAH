import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import {
  LANDING_LANGS,
  LANDING_LABELS,
  landingPath,
  type LandingKey,
  type LandingPage,
} from "@/lib/landing-content";

const OTHER_KEYS: LandingKey[] = ["where-are-you", "islam-10", "return-to-allah", "steadfast"];

/** Shared presentation for the four localized milestone landing pages. */
export function MilestoneLanding({ page }: { page: LandingPage }) {
  const isAr = page.lang === "ar";
  const font = isAr ? "font-arabic" : "";
  const headerLang = isAr ? "ar" : "en";
  const related = OTHER_KEYS.filter((k) => k !== page.key);

  return (
    <main id="main-content" tabIndex={-1} dir={page.dir} className="min-h-dvh bg-background text-foreground">
      <SiteHeader lang={headerLang} />

      <section className="pt-32 pb-12 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">{page.eyebrow}</div>
        <h1 className={`${font} text-4xl md:text-6xl font-bold text-primary mb-4`}>{page.title}</h1>
        <p className={`${font} text-lg text-foreground/80 max-w-2xl mx-auto leading-loose`}>{page.subtitle}</p>
        <p className={`${font} text-sm text-muted-foreground max-w-xl mx-auto mt-3 leading-loose`}>{page.intro}</p>

        <div className="mt-6 flex flex-wrap justify-center gap-2 text-xs">
          {LANDING_LANGS.map((l) => (
            <a
              key={l}
              href={landingPath(page.key, l)}
              hrefLang={l}
              className={`px-3 py-1.5 rounded-full border transition ${
                l === page.lang
                  ? "border-gold text-gold"
                  : "border-border/60 text-foreground/70 hover:border-gold/60 hover:text-gold"
              }`}
            >
              {l === "ar" ? "العربية" : l === "en" ? "English" : "Français"}
            </a>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-12">
        <ul className="grid md:grid-cols-2 gap-4">
          {page.cards.map((c) => (
            <li key={c.title} className="rounded-2xl border border-border/60 bg-card p-6">
              <h2 className={`${font} text-xl font-bold text-primary mb-2`}>{c.title}</h2>
              <p className={`${font} text-sm text-foreground/85 leading-loose`}>{c.body}</p>
              {c.to && (
                <a href={c.to} className={`${font} inline-block mt-3 text-sm text-gold hover:underline`}>
                  {isAr ? "افتح ←" : "Open →"}
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-10 text-center">
          <a
            href={page.ctaTo}
            className={`${font} inline-flex items-center px-7 h-12 rounded-full bg-gold-gradient text-white font-semibold`}
          >
            {page.ctaLabel}
          </a>
        </div>

        <nav aria-label={page.relatedTitle} className="mt-14">
          <h2 className={`${font} text-lg font-bold text-primary mb-4`}>{page.relatedTitle}</h2>
          <ul className="grid sm:grid-cols-3 gap-3">
            {related.map((k) => (
              <li key={k}>
                <a
                  href={landingPath(k, page.lang)}
                  className={`${font} block rounded-xl border border-border/60 px-4 py-3 text-sm hover:border-gold/60 hover:text-gold transition`}
                >
                  {LANDING_LABELS[page.lang][k]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <SiteFooter lang={headerLang} />
    </main>
  );
}
