import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/ru/")({
  head: () => {
    const c = LANGS["ru"];
    return {
      meta: [
        { title: `Al-Bayyinah — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Bayyinah — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "/ru" },
        { property: "og:locale", content: "ru" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: landingHeadLinks("ru"),
    };
  },
  component: () => <LanguageLanding code="ru" />,
});
