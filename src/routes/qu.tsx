import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/qu")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.qu.title}` },
    { name: "description", content: LANGS.qu.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.qu.title}` },
    { property: "og:description", content: LANGS.qu.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("qu") }),
  component: () => <LanguageLanding code="qu" />,
});