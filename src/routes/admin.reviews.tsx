import { createFileRoute } from "@tanstack/react-router";
import { TranslationWorkbench } from "@/components/admin/TranslationWorkbench";
import { TRANSLATABLE_PAGES, TRANSLATION_LOCALES } from "@/lib/page-translations";
import { isReviewableGuidance } from "@/lib/guidance-review";

export const Route = createFileRoute("/admin/reviews")({
  validateSearch: (search: Record<string, unknown>): { page?: string; locale?: string } => ({
    page: typeof search.page === "string" && TRANSLATABLE_PAGES.some((p) => p.slug === search.page && isReviewableGuidance(p.slug)) ? search.page : undefined,
    locale: typeof search.locale === "string" && TRANSLATION_LOCALES.some((l) => l.id === search.locale) ? search.locale : undefined,
  }),
  head: () => ({ meta: [
    { title: "مراجعات الصفحات واعتمادها | الفطرة" },
    { name: "description", content: "تصحيح نصوص الصفحات وتوثيق المراجعة البشرية والشرعية قبل اعتماد شارة الثقة." },
    { property: "og:title", content: "مراجعات الصفحات واعتمادها | الفطرة" },
    { property: "og:description", content: "مراجعة كل صفحة ولغة مع تسجيل المراجعين واعتماد النص المصحح." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: ReviewsAdmin,
});

function ReviewsAdmin() {
  const search = Route.useSearch();
  return <TranslationWorkbench key={`${search.page}-${search.locale}`} page={search.page} locale={search.locale} reviewMode />;
}