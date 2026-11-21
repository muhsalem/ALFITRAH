import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/kn")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.kn.title}` },
    { name: "description", content: LANGS.kn.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.kn.title}` },
    { property: "og:description", content: LANGS.kn.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("kn") }),
  component: () => <LanguageLanding code="kn" />,
});