import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { PageLanguageBar } from "@/components/site/PageLanguageBar";
import { BATTLES_GHURBA_TRANSLATIONS } from "@/lib/battles-ghurba-translations";

const content = BATTLES_GHURBA_TRANSLATIONS.find((row) => row.slug === "battles" && row.locale === "ar");

export const Route = createFileRoute("/battles")({
  head: () => ({ meta: [
    { title: "الغزوات في سياق السيرة — البيّنة" },
    { name: "description", content: "مدخل إلى بدر وأحد والخندق والحديبية وفتح مكة مع التفريق بين التاريخ والحكم الشرعي." },
    { property: "og:title", content: "الغزوات في سياق السيرة — البيّنة" },
    { property: "og:description", content: "مدخل إلى بدر وأحد والخندق والحديبية وفتح مكة مع التفريق بين التاريخ والحكم الشرعي." },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "/battles" }] }),
  component: BattlesPage,
});

function BattlesPage() {
  if (!content) return null;
  const sections = content.body.split(/\n{2,}/).map((paragraph) => {
    const [heading, ...body] = paragraph.split("\n");
    return { heading: heading ?? "", body };
  });
  return <DocPage eyebrow="السيرة" title={content.title} intro={content.summary} sections={sections} path="/battles" footer={<>
    <p className="text-sm text-muted-foreground leading-loose">{content.reviewNote}</p>
    <PageLanguageBar path="/battles" />
  </>} />;
}