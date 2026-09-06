import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { Search } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { searchSite, conceptsFor } from "@/lib/site-index";

const schema = z.object({
  q: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/search")({
  validateSearch: zodValidator(schema),
  head: () => ({
    meta: [
      { title: "نتائج البحث — ابحث بالمعنى لا بالكلمة · البيّنة" },
      {
        name: "description",
        content: "بحث داخليّ يفهم سؤالك ويربطه بشجرة المفاهيم وبمسار الدعوة المناسب لمرحلتك.",
      },
      { property: "og:title", content: "نتائج البحث — البيّنة" },
      { property: "og:description", content: "اكتب ما تشعر به أو ما تسأل عنه، ونحن نوصلك للصفحة والخطوة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: "/search" }],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const navigate = useNavigate({ from: "/search" });
  const [text, setText] = useState(q);

  const results = searchSite(q);
  const concepts = conceptsFor(q);

  return (
    <main className="min-h-screen bg-background text-foreground" dir="rtl">
      <SiteHeader lang="ar" />

      <section className="pt-32 pb-10 px-6 border-b border-border/50">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">SEARCH</div>
          <h1 className="font-arabic text-3xl md:text-5xl font-bold text-primary mb-4">ابحث بالمعنى</h1>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              navigate({ search: { q: text } });
            }}
          >
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="مثال: كيف أبدأ الصلاة؟ · أشعر بالذنب · هل الله موجود؟"
              aria-label="ابحث في الموقع"
              className="flex-1 rounded-full border border-border/60 bg-card px-5 py-3 font-arabic text-sm focus:outline-none focus:border-gold/70"
            />
            <button
              type="submit"
              className="rounded-full bg-gold-gradient text-white px-5 py-3 text-sm font-arabic flex items-center gap-2"
            >
              <Search className="w-4 h-4" /> ابحث
            </button>
          </form>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-12 space-y-10">
        {concepts.length > 0 && (
          <div>
            <h2 className="font-arabic text-xl font-bold text-primary mb-4">شجرة المفاهيم المرتبطة</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {concepts.map((c) => (
                <article key={c.id} className="rounded-2xl border border-gold/40 bg-card p-5">
                  <h3 className="font-arabic text-lg font-bold text-primary">{c.ar}</h3>
                  <p className="text-[11px] text-muted-foreground mb-3" dir="ltr">
                    {c.en}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {c.children.map((ch) => (
                      <Link
                        key={ch.href}
                        to={ch.href}
                        className="rounded-full border border-border/60 px-3 py-1.5 text-xs font-arabic hover:border-gold/60 hover:text-gold transition"
                      >
                        {ch.ar}
                      </Link>
                    ))}
                  </div>
                  <Link to={c.path} className="text-xs font-arabic text-gold hover:underline">
                    {c.pathLabel} ←
                  </Link>
                </article>
              ))}
            </div>
          </div>
        )}

        <div>
          <h2 className="font-arabic text-xl font-bold text-primary mb-4">
            الصفحات {q ? `المطابقة لـ «${q}»` : "المقترحة"}
          </h2>
          {results.length === 0 ? (
            <p className="font-arabic text-muted-foreground">
              لا نتائج — جرّب كلمة أخرى، أو{" "}
              <Link to="/companions" className="text-gold hover:underline">
                تحدَّث إلى مرافق
              </Link>
              .
            </p>
          ) : (
            <ul className="space-y-3">
              {results.map((r) => (
                <li key={r.href}>
                  <Link
                    to={r.href}
                    className="block rounded-2xl border border-border/60 bg-card p-5 hover:border-gold/50 transition"
                  >
                    <div className="text-[11px] text-gold font-arabic mb-1">{r.group}</div>
                    <div className="font-arabic font-semibold text-foreground">{r.title}</div>
                    <div className="font-arabic text-sm text-muted-foreground">{r.desc}</div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="text-center">
          <Link to="/paths" className="font-arabic text-sm text-gold hover:underline">
            لست متأكّدًا من أين تبدأ؟ شاهد لوحة مسارات الدعوة ←
          </Link>
        </div>
      </section>

      <SiteFooter lang="ar" />
    </main>
  );
}
