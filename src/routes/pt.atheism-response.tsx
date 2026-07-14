import { createFileRoute } from "@tanstack/react-router";
import { MythPage } from "@/components/site/MythPage";
import { getDeepContent } from "@/lib/deep-content";

const C = getDeepContent("pt", "atheism-response");

export const Route = createFileRoute("/pt/atheism-response")({
  head: () => ({
    meta: [
      { title: C.meta.title },
      { name: "description", content: C.meta.description },
      { property: "og:title", content: C.meta.title },
      { property: "og:description", content: C.meta.description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/pt/atheism-response" },
    ],
    links: [
      { rel: "canonical", href: "/pt/atheism-response" },
      { rel: "alternate", hrefLang: "ar", href: "/atheism-response" },
      { rel: "alternate", hrefLang: "en", href: "/en/atheism-response" },
      { rel: "alternate", hrefLang: "pt", href: "/pt/atheism-response" },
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
