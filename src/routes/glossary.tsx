import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { GLOSSARY_TERMS } from "@/lib/glossary-terms";

export const Route = createFileRoute("/glossary")({
  head: () => ({
    meta: [
      { title: "معجم البيّنة — مصطلحات الإسلام مشروحة · البيّنة" },
      {
        name: "description",
        content:
          "معجم مصطلحات الإسلام: التوحيد، التقوى، التوبة، الإحسان، الصلاة وغيرها — بالعربيّة والنطق والترجمة وشرحٍ مبسّط ومتقدّم مع الأدلّة.",
      },
      { property: "og:title", content: "معجم البيّنة — مصطلحات الإسلام" },
      {
        property: "og:description",
        content: "كلّ مصطلح: النطق، الترجمة، شرحٌ مبسّط، شرحٌ متقدّم، والأدلّة.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/glossary" }],
  }),
  component: GlossaryLayout,
});

function GlossaryLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // A term page renders through the child route; the index list lives below.
  if (pathname !== "/glossary" && pathname !== "/glossary/") return <Outlet />;
  return <GlossaryIndex />;
}

function GlossaryIndex() {
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter((t) =>
      [t.ar, t.translit, t.en, t.short, t.slug].join(" ").toLowerCase().includes(needle),
    );
  }, [q]);

  return (
    <main id="main-content" tabIndex={-1} dir="rtl" className="min-h-dvh bg-background text-foreground">
      <SiteHeader lang="ar" />

      <section className="pt-32 pb-10 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">GLOSSARY</div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4">معجم البيّنة</h1>
        <p className="font-arabic text-muted-foreground max-w-2xl mx-auto leading-loose">
          المصطلح الواحد يُساء فهمه أكثر ممّا يُفهم. هنا نشرحه كما هو — بلا تهويل ولا تلطيف.
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-12">
        <label className="block mb-8">
          <span className="sr-only">ابحث في المعجم</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث: التوحيد، Tawbah، prayer…"
            className="w-full rounded-2xl border border-border bg-card px-5 py-3.5 font-arabic text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/40"
          />
        </label>

        <ul className="grid sm:grid-cols-2 gap-4">
          {list.map((t) => (
            <li key={t.slug}>
              <Link
                to="/glossary/$term"
                params={{ term: t.slug }}
                className="group h-full flex flex-col rounded-2xl border border-border/60 bg-card p-6 hover:border-gold/60 hover:shadow-elegant transition-all"
              >
                <div className="flex items-baseline justify-between gap-3 mb-1">
                  <h2 className="font-arabic text-2xl font-bold text-primary">{t.ar}</h2>
                  <span className="text-xs text-gold tracking-wider" dir="ltr">
                    {t.translit}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mb-3" dir="ltr">
                  {t.en}
                </p>
                <p className="font-arabic text-sm text-foreground/80 leading-loose">{t.short}</p>
              </Link>
            </li>
          ))}
        </ul>

        {list.length === 0 && (
          <p className="font-arabic text-center text-muted-foreground py-10">
            لا مصطلح بهذا الاسم بعد — جرّب كلمة أخرى.
          </p>
        )}
      </section>
    </main>
  );
}
