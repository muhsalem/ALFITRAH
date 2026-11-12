import { createFileRoute } from "@tanstack/react-router";
import { TRANSLATABLE_PAGES, TRANSLATION_LOCALES } from "@/lib/page-translations";
import { TranslationWorkbench } from "@/components/admin/TranslationWorkbench";

export const Route = createFileRoute("/admin/translations")({
  validateSearch: (search: Record<string, unknown>): { page?: string; locale?: string } => ({
    page: typeof search.page === "string" && TRANSLATABLE_PAGES.some((p) => p.slug === search.page) ? search.page : undefined,
    locale: typeof search.locale === "string" && TRANSLATION_LOCALES.some((l) => l.id === search.locale) ? search.locale : undefined,
  }),
  head: () => ({
    meta: [
      { title: "إدارة ترجمات الصفحات ومراجعتها | الفطرة" },
      { property: "og:title", content: "إدارة ترجمات الصفحات ومراجعتها | الفطرة" },
      { property: "og:description", content: "مراجعة النصوص البشرية والشرعية مع توثيق المراجعين لكل لغة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      {
        name: "description",
        content: "اختر الصفحة واللغة وأدخل النصّ المترجَم مع شارة ثقة لكلّ ترجمة.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: TranslationsAdmin,
});

function TranslationsAdmin() {
 const search = Route.useSearch();
 return <TranslationWorkbench key={`${search.page}-${search.locale}`} page={search.page} locale={search.locale} />;
}
