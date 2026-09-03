import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { EN_DOCS, enDocHead } from "@/lib/en-docs";

const doc = EN_DOCS["faq-non-muslims"];

export const Route = createFileRoute("/en/faq-non-muslims")({
  head: () => enDocHead("faq-non-muslims"),
  component: FaqNonMuslimsEn,
});

function FaqNonMuslimsEn() {
  return (
    <DocPage
      lang="en"
      path="/en/faq-non-muslims"
      eyebrow={doc.eyebrow}
      title={doc.title}
      intro={doc.intro}
      sections={doc.sections}
    />
  );
}
