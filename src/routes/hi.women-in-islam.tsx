import { createFileRoute } from "@tanstack/react-router";
import { MythPage } from "@/components/site/MythPage";
import { getDeepContent } from "@/lib/deep-content";

const C = getDeepContent("hi", "women-in-islam");

export const Route = createFileRoute("/hi/women-in-islam")({
  head: () => ({
    meta: [
      { title: C.meta.title },
      { name: "description", content: C.meta.description },
      { property: "og:title", content: C.meta.title },
      { property: "og:description", content: C.meta.description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/hi/women-in-islam" },
    ],
    links: [
      { rel: "canonical", href: "/hi/women-in-islam" },
      { rel: "alternate", hrefLang: "ar", href: "/women-in-islam" },
      { rel: "alternate", hrefLang: "en", href: "/en/women-in-islam" },
      { rel: "alternate", hrefLang: "hi", href: "/hi/women-in-islam" },
    ],
  }),
  component: () => (
    <MythPage
      lang="hi"
      eyebrow={C.eyebrow}
      title={C.title}
      intro={C.intro}
      blocks={C.blocks}
    />
  ),
});
