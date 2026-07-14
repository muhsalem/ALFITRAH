import { createFileRoute } from "@tanstack/react-router";
import { MythPage } from "@/components/site/MythPage";
import { getDeepContent } from "@/lib/deep-content";

const C = getDeepContent("zh", "jihad");

export const Route = createFileRoute("/zh/jihad")({
  head: () => ({
    meta: [
      { title: C.meta.title },
      { name: "description", content: C.meta.description },
      { property: "og:title", content: C.meta.title },
      { property: "og:description", content: C.meta.description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/zh/jihad" },
    ],
    links: [
      { rel: "canonical", href: "/zh/jihad" },
      { rel: "alternate", hrefLang: "ar", href: "/jihad" },
      { rel: "alternate", hrefLang: "en", href: "/en/jihad" },
      { rel: "alternate", hrefLang: "zh", href: "/zh/jihad" },
    ],
  }),
  component: () => (
    <MythPage
      lang="zh"
      eyebrow={C.eyebrow}
      title={C.title}
      intro={C.intro}
      blocks={C.blocks}
    />
  ),
});
