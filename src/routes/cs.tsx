import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/cs")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.cs.title}` },
    { name: "description", content: LANGS.cs.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.cs.title}` },
    { property: "og:description", content: LANGS.cs.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("cs") }),
  component: () => <LanguageLanding code="cs" />,
});