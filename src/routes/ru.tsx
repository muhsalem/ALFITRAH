import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";

export const Route = createFileRoute("/ru")({
  head: () => {
    const c = LANGS["ru"];
    return {
      meta: [
        { title: `Al-Bayyinah — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Bayyinah — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:url", content: "/ru" },
        { property: "og:locale", content: "ru" },
      ],
      links: [
        { rel: "canonical", href: "/ru" },
        { rel: "alternate", hrefLang: "ru", href: "/ru" },
      ],
    };
  },
  component: () => <LanguageLanding code="ru" />,
});
