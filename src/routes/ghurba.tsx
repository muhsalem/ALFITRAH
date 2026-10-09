import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { PageLanguageBar } from "@/components/site/PageLanguageBar";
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
  const sections = content.body.split(/\n{2,}/).map((paragraph) => {
    const [heading, ...body] = paragraph.split("\n");
    return { heading: heading ?? "", body };
  });
  return <DocPage eyebrow="الثبات" title={content.title} intro={content.summary} sections={sections} path="/ghurba" footer={<>
    <p className="text-sm text-muted-foreground leading-loose">{content.reviewNote}</p>
    <PageLanguageBar path="/ghurba" />
  </>} />;
}