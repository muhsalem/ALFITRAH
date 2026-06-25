import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";

export const Route = createFileRoute("/hi")({
  head: () => {
    const c = LANGS["hi"];
    return {
      meta: [
        { title: `Al-Bayyinah — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Bayyinah — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:url", content: "/hi" },
        { property: "og:locale", content: "hi" },
      ],
      links: [
        { rel: "canonical", href: "/hi" },
        { rel: "alternate", hrefLang: "hi", href: "/hi" },
      ],
    };
  },
  component: () => <LanguageLanding code="hi" />,
});
