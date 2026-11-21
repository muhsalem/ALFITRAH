import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/ha")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.ha.title}` },
    { name: "description", content: LANGS.ha.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.ha.title}` },
    { property: "og:description", content: LANGS.ha.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("ha") }),
  component: () => <LanguageLanding code="ha" />,
});