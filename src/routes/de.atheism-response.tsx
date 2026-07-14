import { createFileRoute } from "@tanstack/react-router";
import { MythPage } from "@/components/site/MythPage";
import { getDeepContent } from "@/lib/deep-content";

const C = getDeepContent("de", "atheism-response");

export const Route = createFileRoute("/de/atheism-response")({
  head: () => ({
    meta: [
      { title: C.meta.title },
      { name: "description", content: C.meta.description },
      { property: "og:title", content: C.meta.title },
      { property: "og:description", content: C.meta.description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/de/atheism-response" },
    ],
    links: [
      { rel: "canonical", href: "/de/atheism-response" },
      { rel: "alternate", hrefLang: "ar", href: "/atheism-response" },
      { rel: "alternate", hrefLang: "en", href: "/en/atheism-response" },
      { rel: "alternate", hrefLang: "de", href: "/de/atheism-response" },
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
