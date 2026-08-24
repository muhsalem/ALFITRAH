import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { ReportButton } from "@/components/site/ReportButton";
import { glossaryBySlug, GLOSSARY_TERMS } from "@/lib/glossary-terms";

export const Route = createFileRoute("/glossary/$term")({
  loader: ({ params }) => {
    const term = glossaryBySlug(params.term);
    if (!term) throw notFound();
    return { term };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "مصطلح غير موجود · البيّنة" }, { name: "robots", content: "noindex" }] };
    }
    const t = loaderData.term;
    const title = `${t.ar} (${t.translit}) — معنى المصطلح · البيّنة`;
    return {
      meta: [
        { title },
        { name: "description", content: `${t.short} شرحٌ مبسّط ومتقدّم مع الأدلّة والمصطلحات المرتبطة.` },
        { property: "og:title", content: title },
        { property: "og:description", content: t.short },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/glossary/${t.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "DefinedTerm",
            name: t.ar,
            alternateName: t.translit,
            description: t.short,
            inDefinedTermSet: { "@type": "DefinedTermSet", name: "معجم البيّنة" },
          }),
        },
      ],
    };
  },
  component: TermPage,
  notFoundComponent: TermNotFound,
});

function TermNotFound() {
  return (
    <main id="main-content" tabIndex={-1} dir="rtl" className="min-h-dvh bg-background text-foreground">
      <SiteHeader lang="ar" />
      <section className="pt-40 pb-24 px-6 text-center">
        <h1 className="font-arabic text-3xl font-bold text-primary mb-4">لا يوجد هذا المصطلح</h1>
        <Link to="/glossary" className="font-arabic text-gold hover:underline">
          ← عُد إلى المعجم
        </Link>
      </section>
    </main>
  );
}

function TermPage() {
  const { term: t } = Route.useLoaderData();
  const related = t.related
    .map((slug) => GLOSSARY_TERMS.find((x) => x.slug === slug))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <main id="main-content" tabIndex={-1} dir="rtl" className="min-h-dvh bg-background text-foreground">
      <SiteHeader lang="ar" />

      <article className="max-w-3xl mx-auto px-6 pt-32 pb-20">
        <Link to="/glossary" className="font-arabic text-sm text-gold hover:underline">
          ← معجم البيّنة
        </Link>

        <header className="mt-5 mb-8 border-b border-border/50 pb-8">
          <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-3">{t.ar}</h1>
          <p className="text-gold tracking-[0.2em] text-sm mb-1" dir="ltr">
            {t.translit}
          </p>
          <p className="text-muted-foreground" dir="ltr">
            {t.en}
          </p>
          <p className="font-arabic text-lg text-foreground/85 leading-loose mt-5">{t.short}</p>
        </header>

        <section className="mb-8">
          <h2 className="font-arabic text-2xl font-bold text-primary mb-3">شرحٌ مبسّط</h2>
          <p className="font-arabic text-lg leading-loose text-foreground/85">{t.simple}</p>
        </section>

        <section className="mb-8">
          <h2 className="font-arabic text-2xl font-bold text-primary mb-3">شرحٌ متقدّم</h2>
          <p className="font-arabic leading-loose text-foreground/80">{t.advanced}</p>
        </section>

        {t.evidence.length > 0 && (
          <section className="mb-8">
            <h2 className="font-arabic text-2xl font-bold text-primary mb-3">الأدلّة</h2>
            <div className="space-y-3">
              {t.evidence.map((e) => (
                <blockquote
                  key={e.ref}
                  className="rounded-2xl border border-border/60 bg-card p-5"
                >
                  <p className="font-arabic text-lg text-gold leading-loose">{e.text}</p>
                  <cite className="font-arabic text-xs text-muted-foreground not-italic">{e.ref}</cite>
                </blockquote>
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="mb-10">
            <h2 className="font-arabic text-2xl font-bold text-primary mb-3">مصطلحات مرتبطة</h2>
            <ul className="flex flex-wrap gap-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    to="/glossary/$term"
                    params={{ term: r.slug }}
                    className="inline-block px-4 py-2 rounded-full border border-border font-arabic text-sm hover:border-gold/60 hover:text-primary transition-colors"
                  >
                    {r.ar}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="flex justify-center">
          <ReportButton lang="ar" />
        </div>
      </article>
    </main>
  );
}
