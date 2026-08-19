import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";

export const Route = createFileRoute("/tl")({
  head: () => {
    const c = LANGS["tl"];
    return {
      meta: [
        { title: `Al-Bayyinah — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Bayyinah — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:url", content: "/tl" },
        { property: "og:locale", content: "tl" },
      ],
      links: [
        { rel: "canonical", href: "/tl" },
        { rel: "alternate", hrefLang: "tl", href: "/tl" },
      ],
    };
  },
  component: () => <LanguageLanding code="tl" />,
});
