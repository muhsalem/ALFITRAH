import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";

export const Route = createFileRoute("/es")({
  head: () => {
    const c = LANGS["es"];
    return {
      meta: [
        { title: `Al-Bayyinah — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Bayyinah — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:url", content: "/es" },
        { property: "og:locale", content: "es" },
      ],
      links: [
        { rel: "canonical", href: "/es" },
        { rel: "alternate", hrefLang: "es", href: "/es" },
      ],
    };
  },
  component: () => <LanguageLanding code="es" />,
});
