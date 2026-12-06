import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, ShieldQuestion } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getPublishedCms } from "@/lib/cms.functions";
import { reviewForPublishedPage } from "@/lib/review-directory";
import { LINKABLE_PATHS, REFERENCE_KIND_LABEL, referencesForPath } from "@/lib/references";

export const Route = createFileRoute("/reviewed-references")({
  head: () => ({
    meta: [
      { title: "المصادر وحالة مراجعة الصفحات | الفطرة — Al-Fitrah" },
      { name: "description", content: "كل مرجع شرعي مع الصفحة المرتبطة به، وحالة مراجعة تلك الصفحة بشريًا وشرعيًا بوضوح." },
      { property: "og:title", content: "المصادر وحالة مراجعة الصفحات | الفطرة" },
      { property: "og:description", content: "حالة المراجعة البشرية والشرعية الموثّقة لكل صفحة عربية، مع مصادرها الأصلية." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ReviewedReferencesPage,
});

function ReviewedReferencesPage() {
  const fetchCms = useServerFn(getPublishedCms);
  const { data = [], isPending } = useQuery({ queryKey: ["cms-translation", "ar", "review-directory"], queryFn: () => fetchCms({ data: { kind: "article", locale: "ar" } }), staleTime: 5 * 60 * 1000, retry: false });
  const rows = LINKABLE_PATHS.map((p) => {
    const trust = reviewForPublishedPage(data, p.path.slice(1));
    return { ...p, trust, refs: referencesForPath(p.path), reviewed: !!trust };
  }).filter((r) => r.refs.length > 0);
  const reviewed = rows.filter((r) => r.reviewed);
  const pending = rows.filter((r) => !r.reviewed);

  const Section = ({ title, items, ok }: { title: string; items: typeof rows; ok: boolean }) => (
    <section className="mt-10">
      <h2 className="text-xl font-bold text-gold mb-4">{title} ({items.length})</h2>
      {items.length === 0 && <p className="text-sm text-muted-foreground">لا توجد صفحات في هذا القسم بعد.</p>}
      <ul className="space-y-4 list-none p-0">
        {items.map((r) => (
          <li key={r.path} className={`rounded-xl border p-4 ${ok ? "border-emerald/40 bg-emerald/5" : "border-border bg-muted/30"}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <a href={r.path} className="font-bold hover:text-gold underline">{r.label}</a>
              <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs border ${ok ? "border-emerald/50 text-emerald" : "border-border text-muted-foreground"}`}>
                {ok ? <BadgeCheck className="w-4 h-4" aria-hidden="true" /> : <ShieldQuestion className="w-4 h-4" aria-hidden="true" />}
                {ok ? `راجعه: ${r.trust?.reviewer} · ${r.trust?.reviewedAt}` : "بانتظار المراجعة البشرية والشرعية"}
              </span>
            </div>
            {ok && r.trust?.review && <p className="mt-2 text-xs text-foreground/80">المراجع البشري: {r.trust.review.humanReviewer} · مؤهل المراجع الشرعي: {r.trust.review.scholarlyQualification}</p>}
            <ul className="mt-3 space-y-1 text-sm text-foreground/80 list-none p-0">
              {r.refs.map((ref) => (
                <li key={ref.id}>
                  <span className="inline-block rounded border border-border/60 px-1.5 py-0.5 text-[10px] text-muted-foreground me-2">{REFERENCE_KIND_LABEL[ref.kind].ar}</span>
                  {ref.url ? <a href={ref.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold underline">{ref.title.ar}</a> : ref.title.ar}
                  <span className="text-muted-foreground"> — {ref.author.ar}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <div dir="rtl" className="min-h-screen bg-background font-arabic">
      <SiteHeader lang="ar" />
      <main className="pt-24 pb-16 max-w-3xl mx-auto px-4">
        <h1 className="text-3xl font-bold">المصادر وحالة مراجعة الصفحات</h1>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          تظهر الشارة الخضراء فقط مع مراجعة بشرية وشرعية موثّقة للنص المنشور نفسه، تتضمن أسماء المراجعين والمؤهل والتاريخ وتأكيد اكتمال المراجعتين. وجود مرجع لا يعني اعتماد الصفحة؛ هذه القائمة تخص النسخة العربية.
          الترجمات لها مراجعة مستقلة. <Link to="/advisory-board" className="text-gold underline">من يراجع المحتوى؟</Link>
        </p>
        {isPending && <p className="mt-4 text-sm text-muted-foreground" role="status">جارٍ التحقق من المراجعات المنشورة؛ لا يُعرض اعتماد قبل التحقق.</p>}
        <Section title="صفحات مراجَعة بشريًا وشرعيًا" items={reviewed} ok />
        <Section title="صفحات بانتظار المراجعة" items={pending} ok={false} />
      </main>
      <SiteFooter lang="ar" />
    </div>
  );
}
