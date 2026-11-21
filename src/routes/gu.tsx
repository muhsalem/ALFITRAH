import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/gu")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.gu.title}` },
    { name: "description", content: LANGS.gu.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.gu.title}` },
    { property: "og:description", content: LANGS.gu.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("gu") }),
  component: () => <LanguageLanding code="gu" />,
});