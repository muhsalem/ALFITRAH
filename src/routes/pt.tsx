import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";

export const Route = createFileRoute("/pt")({
  head: () => {
    const c = LANGS["pt"];
    return {
      meta: [
        { title: `Al-Bayyinah — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Bayyinah — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:url", content: "/pt" },
        { property: "og:locale", content: "pt" },
      ],
      links: [
        { rel: "canonical", href: "/pt" },
        { rel: "alternate", hrefLang: "pt", href: "/pt" },
      ],
    };
  },
  component: () => <LanguageLanding code="pt" />,
});
