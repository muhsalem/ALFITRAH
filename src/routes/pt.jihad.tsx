import { topicAlternates, DEEP_HREFLANGS } from "@/lib/hreflang";
import { createFileRoute } from "@tanstack/react-router";
import { MythPage } from "@/components/site/MythPage";
import { getDeepContent } from "@/lib/deep-content";

const C = getDeepContent("pt", "jihad");

export const Route = createFileRoute("/pt/jihad")({
  head: () => ({
    meta: [
      { title: C.meta.title },
      { name: "description", content: C.meta.description },
      { property: "og:title", content: C.meta.title },
      { property: "og:description", content: C.meta.description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/pt/jihad" },
    ],
    links: [
      { rel: "canonical", href: "/pt/jihad" },
      ...topicAlternates("jihad", DEEP_HREFLANGS),
    ],
  }),
  component: () => (
    <MythPage
      lang="pt"
      eyebrow={C.eyebrow}
      title={C.title}
      intro={C.intro}
      blocks={C.blocks}
    />
  ),
});
