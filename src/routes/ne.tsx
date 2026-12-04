import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/ne")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.ne.title}` },
    { name: "description", content: LANGS.ne.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.ne.title}` },
    { property: "og:description", content: LANGS.ne.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("ne") }),
  component: () => <LanguageLanding code="ne" />,
});