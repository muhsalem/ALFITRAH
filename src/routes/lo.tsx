import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/lo")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.lo.title}` },
    { name: "description", content: LANGS.lo.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.lo.title}` },
    { property: "og:description", content: LANGS.lo.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("lo") }),
  component: () => <LanguageLanding code="lo" />,
});