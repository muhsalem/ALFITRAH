import { createFileRoute } from "@tanstack/react-router";
import { MythPage } from "@/components/site/MythPage";
import { getDeepContent } from "@/lib/deep-content";

const C = getDeepContent("es", "atheism-response");

export const Route = createFileRoute("/es/atheism-response")({
  head: () => ({
    meta: [
      { title: C.meta.title },
      { name: "description", content: C.meta.description },
      { property: "og:title", content: C.meta.title },
      { property: "og:description", content: C.meta.description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/es/atheism-response" },
    ],
    links: [
      { rel: "canonical", href: "/es/atheism-response" },
      { rel: "alternate", hrefLang: "ar", href: "/atheism-response" },
      { rel: "alternate", hrefLang: "en", href: "/en/atheism-response" },
      { rel: "alternate", hrefLang: "es", href: "/es/atheism-response" },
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
