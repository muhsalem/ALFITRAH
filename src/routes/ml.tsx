import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/ml")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.ml.title}` },
    { name: "description", content: LANGS.ml.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.ml.title}` },
    { property: "og:description", content: LANGS.ml.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("ml") }),
  component: () => <LanguageLanding code="ml" />,
});