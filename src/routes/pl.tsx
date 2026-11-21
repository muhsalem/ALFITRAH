import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/pl")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.pl.title}` },
    { name: "description", content: LANGS.pl.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.pl.title}` },
    { property: "og:description", content: LANGS.pl.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("pl") }),
  component: () => <LanguageLanding code="pl" />,
});