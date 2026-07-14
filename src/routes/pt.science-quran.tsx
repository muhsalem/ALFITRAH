import { createFileRoute } from "@tanstack/react-router";
import { MythPage } from "@/components/site/MythPage";
import { getDeepContent } from "@/lib/deep-content";

const C = getDeepContent("pt", "science-quran");

export const Route = createFileRoute("/pt/science-quran")({
  head: () => ({
    meta: [
      { title: C.meta.title },
      { name: "description", content: C.meta.description },
      { property: "og:title", content: C.meta.title },
      { property: "og:description", content: C.meta.description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/pt/science-quran" },
    ],
    links: [
      { rel: "canonical", href: "/pt/science-quran" },
      { rel: "alternate", hrefLang: "ar", href: "/science-quran" },
      { rel: "alternate", hrefLang: "en", href: "/en/science-quran" },
      { rel: "alternate", hrefLang: "pt", href: "/pt/science-quran" },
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
