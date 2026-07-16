import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";

export const Route = createFileRoute("/sw")({
  head: () => {
    const c = LANGS["sw"];
    return {
      meta: [
        { title: `Al-Bayyinah — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Bayyinah — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:url", content: "/sw" },
        { property: "og:locale", content: "sw" },
      ],
      links: [
        { rel: "canonical", href: "/sw" },
        { rel: "alternate", hrefLang: "sw", href: "/sw" },
      ],
    };
  },
  component: () => <LanguageLanding code="sw" />,
});
