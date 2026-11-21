import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/uk")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.uk.title}` },
    { name: "description", content: LANGS.uk.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.uk.title}` },
    { property: "og:description", content: LANGS.uk.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("uk") }),
  component: () => <LanguageLanding code="uk" />,
});