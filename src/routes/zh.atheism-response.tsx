import { topicAlternates, DEEP_HREFLANGS } from "@/lib/hreflang";
import { createFileRoute } from "@tanstack/react-router";
import { MythPage } from "@/components/site/MythPage";
import { getDeepContent } from "@/lib/deep-content";

const C = getDeepContent("zh", "atheism-response");

export const Route = createFileRoute("/zh/atheism-response")({
  head: () => ({
    meta: [
      { title: C.meta.title },
      { name: "description", content: C.meta.description },
      { property: "og:title", content: C.meta.title },
      { property: "og:description", content: C.meta.description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/zh/atheism-response" },
    ],
    links: [
      { rel: "canonical", href: "/zh/atheism-response" },
      ...topicAlternates("atheism-response", DEEP_HREFLANGS),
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
