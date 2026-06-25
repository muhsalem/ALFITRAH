import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";

export const Route = createFileRoute("/ja")({
  head: () => {
    const c = LANGS["ja"];
    return {
      meta: [
        { title: `Al-Bayyinah — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Bayyinah — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:url", content: "/ja" },
        { property: "og:locale", content: "ja" },
      ],
      links: [
        { rel: "canonical", href: "/ja" },
        { rel: "alternate", hrefLang: "ja", href: "/ja" },
      ],
    };
  },
  component: () => <LanguageLanding code="ja" />,
});
