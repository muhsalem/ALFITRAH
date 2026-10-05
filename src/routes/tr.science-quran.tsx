import { topicAlternates, DEEP_HREFLANGS } from "@/lib/hreflang";
import { createFileRoute } from "@tanstack/react-router";
import { MythPage } from "@/components/site/MythPage";
import { getDeepContent } from "@/lib/deep-content";

const C = getDeepContent("tr", "science-quran");

export const Route = createFileRoute("/tr/science-quran")({
  head: () => ({
    meta: [
      { title: C.meta.title },
      { name: "description", content: C.meta.description },
      { property: "og:title", content: C.meta.title },
      { property: "og:description", content: C.meta.description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/tr/science-quran" }, ...topicAlternates("science-quran", DEEP_HREFLANGS)],
  }),
  component: () => <MythPage lang="tr" eyebrow={C.eyebrow} title={C.title} intro={C.intro} blocks={C.blocks} />,
});
