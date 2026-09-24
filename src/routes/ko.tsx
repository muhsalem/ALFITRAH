import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/ko")({
  head: () => {
    const c = LANGS["ko"];
    return {
      meta: [
        { title: `Al-Furqan — ${c.allahH}` },
        { name: "description", content: c.subtitle },
        { property: "og:title", content: `Al-Furqan — ${c.allahH}` },
        { property: "og:description", content: c.subtitle },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "/ko" },
        { property: "og:locale", content: "ko" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: landingHeadLinks("ko"),
    };
  },
  component: () => <LanguageLanding code="ko" />,
});
