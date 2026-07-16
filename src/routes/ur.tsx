import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";

export const Route = createFileRoute("/ur")({
  head: () => {
    const c = LANGS["ur"];
    return {
      meta: [
        { title: `Al-Bayyinah — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Bayyinah — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:url", content: "/ur" },
        { property: "og:locale", content: "ur" },
      ],
      links: [
        { rel: "canonical", href: "/ur" },
        { rel: "alternate", hrefLang: "ur", href: "/ur" },
      ],
    };
  },
  component: () => <LanguageLanding code="ur" />,
});
