import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";

export const Route = createFileRoute("/zh")({
  head: () => {
    const c = LANGS["zh"];
    return {
      meta: [
        { title: `Al-Bayyinah — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Bayyinah — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:url", content: "/zh" },
        { property: "og:locale", content: "zh" },
      ],
      links: [
        { rel: "canonical", href: "/zh" },
        { rel: "alternate", hrefLang: "zh", href: "/zh" },
      ],
    };
  },
  component: () => <LanguageLanding code="zh" />,
});
