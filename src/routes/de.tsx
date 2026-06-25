import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";

export const Route = createFileRoute("/de")({
  head: () => {
    const c = LANGS["de"];
    return {
      meta: [
        { title: `Al-Bayyinah — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Bayyinah — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:url", content: "/de" },
        { property: "og:locale", content: "de" },
      ],
      links: [
        { rel: "canonical", href: "/de" },
        { rel: "alternate", hrefLang: "de", href: "/de" },
      ],
    };
  },
  component: () => <LanguageLanding code="de" />,
});
