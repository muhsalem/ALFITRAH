import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/km")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.km.title}` },
    { name: "description", content: LANGS.km.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.km.title}` },
    { property: "og:description", content: LANGS.km.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("km") }),
  component: () => <LanguageLanding code="km" />,
});