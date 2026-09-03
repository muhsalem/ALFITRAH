import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { EN_DOCS, enDocHead } from "@/lib/en-docs";

const doc = EN_DOCS["quran-first-time"];

export const Route = createFileRoute("/en/quran-first-time")({
  head: () => enDocHead("quran-first-time"),
  component: QuranFirstTimeEn,
});

function QuranFirstTimeEn() {
  return (
    <DocPage
      lang="en"
      path="/en/quran-first-time"
      eyebrow={doc.eyebrow}
      title={doc.title}
      intro={doc.intro}
      sections={doc.sections}
    />
  );
}
