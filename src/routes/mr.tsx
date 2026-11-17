import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/mr")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.mr.title}` },
    { name: "description", content: LANGS.mr.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.mr.title}` },
    { property: "og:description", content: LANGS.mr.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("mr") }),
  component: () => <LanguageLanding code="mr" />,
});