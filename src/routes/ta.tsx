import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/ta")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.ta.title}` },
    { name: "description", content: LANGS.ta.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.ta.title}` },
    { property: "og:description", content: LANGS.ta.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("ta") }),
  component: () => <LanguageLanding code="ta" />,
});