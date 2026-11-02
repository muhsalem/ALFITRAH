import { createFileRoute } from "@tanstack/react-router";
import { GuidanceDocPage } from "@/components/site/GuidanceDocPage";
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
  return <GuidanceDocPage slug="battles" eyebrow="السيرة" content={content} />;
}