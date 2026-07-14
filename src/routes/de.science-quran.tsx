import { createFileRoute } from "@tanstack/react-router";
import { MythPage } from "@/components/site/MythPage";
import { getDeepContent } from "@/lib/deep-content";

const C = getDeepContent("de", "science-quran");

export const Route = createFileRoute("/de/science-quran")({
  head: () => ({
    meta: [
      { title: C.meta.title },
      { name: "description", content: C.meta.description },
      { property: "og:title", content: C.meta.title },
      { property: "og:description", content: C.meta.description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/de/science-quran" },
    ],
    links: [
      { rel: "canonical", href: "/de/science-quran" },
      { rel: "alternate", hrefLang: "ar", href: "/science-quran" },
      { rel: "alternate", hrefLang: "en", href: "/en/science-quran" },
      { rel: "alternate", hrefLang: "de", href: "/de/science-quran" },
    ],
  }),
  component: () => (
    <MythPage
      lang="de"
      eyebrow={C.eyebrow}
      title={C.title}
      intro={C.intro}
      blocks={C.blocks}
    />
  ),
});
