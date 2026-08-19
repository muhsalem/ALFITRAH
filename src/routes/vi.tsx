import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";

export const Route = createFileRoute("/vi")({
  head: () => {
    const c = LANGS["vi"];
    return {
      meta: [
        { title: `Al-Bayyinah — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Bayyinah — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:url", content: "/vi" },
        { property: "og:locale", content: "vi" },
      ],
      links: [
        { rel: "canonical", href: "/vi" },
        { rel: "alternate", hrefLang: "vi", href: "/vi" },
      ],
    };
  },
  component: () => <LanguageLanding code="vi" />,
});
