import { createFileRoute } from "@tanstack/react-router";
import { LanguageLanding } from "@/components/site/LanguageLanding";
import { LANGS } from "@/lib/translations";
import { landingHeadLinks } from "@/lib/hreflang";

export const Route = createFileRoute("/si")({
  head: () => ({ meta: [
    { title: `Al-Fitrah — ${LANGS.si.title}` },
    { name: "description", content: LANGS.si.subtitle },
    { property: "og:title", content: `Al-Fitrah — ${LANGS.si.title}` },
    { property: "og:description", content: LANGS.si.subtitle },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: landingHeadLinks("si") }),
  component: () => <LanguageLanding code="si" />,
});