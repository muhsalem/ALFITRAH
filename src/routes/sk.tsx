import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/sk")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.sk.title}` },
    { name: "description", content: LANGS.sk.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.sk.title}` },
    { property: "og:description", content: LANGS.sk.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("sk") }),
  component: () => <LanguageLanding code="sk" />,
});