import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";

export const Route = createFileRoute("/it")({
  head: () => {
    const c = LANGS["it"];
    return {
      meta: [
        { title: `Al-Bayyinah — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Bayyinah — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:url", content: "/it" },
        { property: "og:locale", content: "it" },
      ],
      links: [
        { rel: "canonical", href: "/it" },
        { rel: "alternate", hrefLang: "it", href: "/it" },
      ],
    };
  },
  component: () => <LanguageLanding code="it" />,
});
