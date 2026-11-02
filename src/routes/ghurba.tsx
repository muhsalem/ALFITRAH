import { createFileRoute } from "@tanstack/react-router";
import { GuidanceDocPage } from "@/components/site/GuidanceDocPage";
import { BATTLES_GHURBA_TRANSLATIONS } from "@/lib/battles-ghurba-translations";

const content = BATTLES_GHURBA_TRANSLATIONS.find((row) => row.slug === "ghurba" && row.locale === "ar");

export const Route = createFileRoute("/ghurba")({
  head: () => ({ meta: [
    { title: "الغُربة والثبات دون عزلة — البيّنة" },
    { name: "description", content: "إرشاد للمسلم الجديد حين يشعر بالغربة: الثبات مع البرّ بالأهل والصحبة الآمنة." },
    { property: "og:title", content: "الغُربة والثبات دون عزلة — البيّنة" },
    { property: "og:description", content: "إرشاد للمسلم الجديد حين يشعر بالغربة: الثبات مع البرّ بالأهل والصحبة الآمنة." },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "/ghurba" }] }),
  component: GhurbaPage,
});

function GhurbaPage() {
  if (!content) return null;
  return <GuidanceDocPage slug="ghurba" eyebrow="الثبات" content={content} />;
}