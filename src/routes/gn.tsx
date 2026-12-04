import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/gn")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.gn.title}` },
    { name: "description", content: LANGS.gn.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.gn.title}` },
    { property: "og:description", content: LANGS.gn.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("gn") }),
  component: () => <LanguageLanding code="gn" />,
});