import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";

export const Route = createFileRoute("/tr")({
  head: () => {
    const c = LANGS["tr"];
    return {
      meta: [
        { title: `Al-Bayyinah — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Bayyinah — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:url", content: "/tr" },
        { property: "og:locale", content: "tr" },
      ],
      links: [
        { rel: "canonical", href: "/tr" },
        { rel: "alternate", hrefLang: "tr", href: "/tr" },
      ],
    };
  },
  component: () => <LanguageLanding code="tr" />,
});
