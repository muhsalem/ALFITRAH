import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { NAV_GROUPS } from "@/lib/site-nav";

const TITLE = "خريطة الموقع — كلّ صفحات البيّنة مرتّبة | البيّنة";
const DESC =
  "فهرس منظّم لكلّ أقسام منصّة البيّنة: البداية، أركان الإيمان، الشبهات، مقارنة الأديان، ما بعد الشهادة، الدعم، الموارد، والتبرّع.";
const URL = "https://open-hearts-bridge.lovable.app/map";

export const Route = createFileRoute("/map")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: SiteMapPage,
});

function SiteMapPage() {
  const groups = NAV_GROUPS.ar;
  return (
    <div dir="rtl" className="min-h-screen bg-background">
      <SiteHeader lang="ar" />
      <main id="main-content" className="pt-28 pb-24 px-6">
        <header className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4">
            SITE MAP
          </p>
          <h1 className="font-arabic text-4xl md:text-5xl font-bold text-primary mb-5 leading-tight">
            خريطة الموقع
          </h1>
          <p className="font-arabic text-base md:text-lg text-foreground/75 leading-loose">
            كلّ صفحات المنصّة مرتّبة في أقسام واضحة — اختر ما يناسب مرحلتك.
          </p>
        </header>

        <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <section
              key={group.id}
              aria-labelledby={`grp-${group.id}`}
              className="rounded-2xl border border-border/60 bg-card/40 p-6"
            >
              <h2
                id={`grp-${group.id}`}
                className="font-arabic text-lg font-bold text-primary mb-4"
              >
                {group.title}
              </h2>
              <ul className="space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="font-arabic text-sm text-foreground/85 hover:text-gold transition"
                    >
                      {item.label}
                    </a>
                    {item.desc && (
                      <span className="block font-arabic text-xs text-muted-foreground leading-relaxed">
                        {item.desc}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter lang="ar" />
    </div>
  );
}
