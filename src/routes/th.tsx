import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";

export const Route = createFileRoute("/th")({
  head: () => {
    const c = LANGS["th"];
    return {
      meta: [
        { title: `Al-Bayyinah — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Bayyinah — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:url", content: "/th" },
        { property: "og:locale", content: "th" },
      ],
      links: [
        { rel: "canonical", href: "/th" },
        { rel: "alternate", hrefLang: "th", href: "/th" },
      ],
    };
  },
  component: () => <LanguageLanding code="th" />,
});
