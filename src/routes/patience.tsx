import { createFileRoute } from "@tanstack/react-router";
import { DocPage } from "@/components/site/DocPage";
import { PageLanguageBar } from "@/components/site/PageLanguageBar";
import { PATIENCE_FASTING_TRANSLATIONS } from "@/lib/patience-fasting-translations";

const content = PATIENCE_FASTING_TRANSLATIONS.find((row) => row.slug === "patience" && row.locale === "ar");

export const Route = createFileRoute("/patience")({
  head: () => ({ meta: [
    { title: "الصبر عند الابتلاء — البيّنة" },
    { name: "description", content: "الصبر والحزن في الإسلام، وخطوات للثبات مع طلب الحماية والعلاج عند الحاجة ومراجع القرآن والسنة." },
    { property: "og:title", content: "الصبر عند الابتلاء — البيّنة" },
    { property: "og:description", content: "إرشاد للمسلم الجديد عن الصبر دون إهمال المشاعر أو السلامة أو العلاج." },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "/patience" }] }),
  component: PatiencePage,
});

function PatiencePage() {
  if (!content) return null;
  const sections = content.body.split(/\n{2,}/).map((paragraph) => {
    const [heading, ...body] = paragraph.split("\n");
    return { heading: heading ?? "", body };
  });
  return <DocPage eyebrow="الصبر والثبات" title={content.title} intro={content.summary} sections={sections} path="/patience" footer={<>
    <p className="text-sm text-muted-foreground leading-loose">{content.reviewNote}</p>
    <PageLanguageBar path="/patience" />
  </>} />;
}