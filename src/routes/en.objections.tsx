import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { EN_DOCS, enDocHead } from "@/lib/en-docs";

const doc = EN_DOCS["objections"];

export const Route = createFileRoute("/en/objections")({
  head: () => enDocHead("objections"),
  component: ObjectionsEn,
});

function ObjectionsEn() {
  return (
    <DocPage
      lang="en"
      path="/en/objections"
      eyebrow={doc.eyebrow}
      title={doc.title}
      intro={doc.intro}
      sections={doc.sections}
    />
  );
}
