import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { EN_DOCS, enDocHead } from "@/lib/en-docs";

const doc = EN_DOCS["about"];

export const Route = createFileRoute("/en/about")({
  head: () => enDocHead("about"),
  component: AboutEn,
});

function AboutEn() {
  return (
    <DocPage
      lang="en"
      path="/en/about"
      eyebrow={doc.eyebrow}
      title={doc.title}
      intro={doc.intro}
      sections={doc.sections}
    />
  );
}
