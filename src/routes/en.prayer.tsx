import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { EN_DOCS, enDocHead } from "@/lib/en-docs";

const doc = EN_DOCS["prayer"];

export const Route = createFileRoute("/en/prayer")({
  head: () => enDocHead("prayer"),
  component: PrayerEn,
});

function PrayerEn() {
  return (
    <DocPage
      lang="en"
      path="/en/prayer"
      eyebrow={doc.eyebrow}
      title={doc.title}
      intro={doc.intro}
      sections={doc.sections}
    />
  );
}
