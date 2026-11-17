import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/te")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.te.title}` },
    { name: "description", content: LANGS.te.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.te.title}` },
    { property: "og:description", content: LANGS.te.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("te") }),
  component: () => <LanguageLanding code="te" />,
});