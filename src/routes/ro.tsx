import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/ro")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.ro.title}` },
    { name: "description", content: LANGS.ro.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.ro.title}` },
    { property: "og:description", content: LANGS.ro.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("ro") }),
  component: () => <LanguageLanding code="ro" />,
});