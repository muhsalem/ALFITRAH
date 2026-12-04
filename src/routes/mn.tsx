import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/mn")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.mn.title}` },
    { name: "description", content: LANGS.mn.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.mn.title}` },
    { property: "og:description", content: LANGS.mn.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("mn") }),
  component: () => <LanguageLanding code="mn" />,
});