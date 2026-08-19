import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";

export const Route = createFileRoute("/bn")({
  head: () => {
    const c = LANGS["bn"];
    return {
      meta: [
        { title: `Al-Bayyinah — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Bayyinah — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:url", content: "/bn" },
        { property: "og:locale", content: "bn" },
      ],
      links: [
        { rel: "canonical", href: "/bn" },
        { rel: "alternate", hrefLang: "bn", href: "/bn" },
      ],
    };
  },
  component: () => <LanguageLanding code="bn" />,
});
