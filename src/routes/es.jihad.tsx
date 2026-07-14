import { createFileRoute } from "@tanstack/react-router";
import { MythPage } from "@/components/site/MythPage";
import { getDeepContent } from "@/lib/deep-content";

const C = getDeepContent("es", "jihad");

export const Route = createFileRoute("/es/jihad")({
  head: () => ({
    meta: [
      { title: C.meta.title },
      { name: "description", content: C.meta.description },
      { property: "og:title", content: C.meta.title },
      { property: "og:description", content: C.meta.description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/es/jihad" },
    ],
    links: [
      { rel: "canonical", href: "/es/jihad" },
      { rel: "alternate", hrefLang: "ar", href: "/jihad" },
      { rel: "alternate", hrefLang: "en", href: "/en/jihad" },
      { rel: "alternate", hrefLang: "es", href: "/es/jihad" },
    ],
  }),
  component: () => (
    <MythPage
      lang="es"
      eyebrow={C.eyebrow}
      title={C.title}
      intro={C.intro}
      blocks={C.blocks}
    />
  ),
});
