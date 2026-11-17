import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/pa")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.pa.title}` },
    { name: "description", content: LANGS.pa.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.pa.title}` },
    { property: "og:description", content: LANGS.pa.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("pa") }),
  component: () => <LanguageLanding code="pa" />,
});