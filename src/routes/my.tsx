import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/my")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.my.title}` },
    { name: "description", content: LANGS.my.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.my.title}` },
    { property: "og:description", content: LANGS.my.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("my") }),
  component: () => <LanguageLanding code="my" />,
});