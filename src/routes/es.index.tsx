import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/es/")({
  head: () => {
    const c = LANGS["es"];
    return {
      meta: [
        { title: `Al-Bayyinah — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Bayyinah — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "/es" },
        { property: "og:locale", content: "es" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: landingHeadLinks("es"),
    };
  },
  component: () => <LanguageLanding code="es" />,
});
