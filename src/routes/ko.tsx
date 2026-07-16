import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";

export const Route = createFileRoute("/ko")({
  head: () => {
    const c = LANGS["ko"];
    return {
      meta: [
        { title: `Al-Bayyinah — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Bayyinah — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:url", content: "/ko" },
        { property: "og:locale", content: "ko" },
      ],
      links: [
        { rel: "canonical", href: "/ko" },
        { rel: "alternate", hrefLang: "ko", href: "/ko" },
      ],
    };
  },
  component: () => <LanguageLanding code="ko" />,
});
