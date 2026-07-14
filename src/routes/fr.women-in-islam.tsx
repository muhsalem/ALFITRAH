import { createFileRoute } from "@tanstack/react-router";
import { MythPage } from "@/components/site/MythPage";
import { getDeepContent } from "@/lib/deep-content";

const C = getDeepContent("fr", "women-in-islam");

export const Route = createFileRoute("/fr/women-in-islam")({
  head: () => ({
    meta: [
      { title: C.meta.title },
      { name: "description", content: C.meta.description },
      { property: "og:title", content: C.meta.title },
      { property: "og:description", content: C.meta.description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/fr/women-in-islam" },
    ],
    links: [
      { rel: "canonical", href: "/fr/women-in-islam" },
      { rel: "alternate", hrefLang: "ar", href: "/women-in-islam" },
      { rel: "alternate", hrefLang: "en", href: "/en/women-in-islam" },
      { rel: "alternate", hrefLang: "fr", href: "/fr/women-in-islam" },
    ],
  }),
  component: () => (
    <MythPage
      lang="fr"
      eyebrow={C.eyebrow}
      title={C.title}
      intro={C.intro}
      blocks={C.blocks}
    />
  ),
});
