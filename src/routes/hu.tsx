import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/hu")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.hu.title}` },
    { name: "description", content: LANGS.hu.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.hu.title}` },
    { property: "og:description", content: LANGS.hu.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("hu") }),
  component: () => <LanguageLanding code="hu" />,
});