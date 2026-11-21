import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/nl")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.nl.title}` },
    { name: "description", content: LANGS.nl.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.nl.title}` },
    { property: "og:description", content: LANGS.nl.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("nl") }),
  component: () => <LanguageLanding code="nl" />,
});