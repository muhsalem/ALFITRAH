import { topicAlternates, DEEP_HREFLANGS } from "@/lib/hreflang";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { MythPage } from "@/components/site/MythPage";
import { getDeepContent } from "@/lib/deep-content";

const C = getDeepContent("az", "science-quran");

export const Route = createFileRoute("/az/science-quran")({
  beforeLoad: () => { throw redirect({ to: "/science-quran", replace: true }); },
  head: () => ({
    meta: [
      { title: C.meta.title },
      { name: "description", content: C.meta.description },
      { property: "og:title", content: C.meta.title },
      { property: "og:description", content: C.meta.description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/az/science-quran" }, ...topicAlternates("science-quran", DEEP_HREFLANGS)],
  }),
  component: () => <MythPage lang="az" eyebrow={C.eyebrow} title={C.title} intro={C.intro} blocks={C.blocks} />,
});
