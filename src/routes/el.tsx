import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";

export const Route = createFileRoute("/el")({
  head: () => {
    const c = LANGS["el"];
    return {
      meta: [
        { title: `Al-Bayyinah — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Bayyinah — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:url", content: "/el" },
        { property: "og:locale", content: "el" },
      ],
      links: [
        { rel: "canonical", href: "/el" },
        { rel: "alternate", hrefLang: "el", href: "/el" },
      ],
    };
  },
  component: () => <LanguageLanding code="el" />,
});
