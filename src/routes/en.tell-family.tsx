import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { EN_DOCS, enDocHead } from "@/lib/en-docs";

const doc = EN_DOCS["tell-family"];

export const Route = createFileRoute("/en/tell-family")({
  head: () => enDocHead("tell-family"),
  component: TellFamilyEn,
});

function TellFamilyEn() {
  return (
    <DocPage
      lang="en"
      path="/en/tell-family"
      eyebrow={doc.eyebrow}
      title={doc.title}
      intro={doc.intro}
      sections={doc.sections}
    />
  );
}
