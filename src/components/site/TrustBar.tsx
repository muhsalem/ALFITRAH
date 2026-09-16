import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { BadgeCheck, CalendarDays, BookOpen, Flag, PenLine, ShieldQuestion } from "lucide-react";
import { CERTAINTY_LABEL, getTrust } from "@/lib/content-trust";
import {
  REFERENCE_KIND_LABEL,
  REFERENCE_CMS_KIND,
  REFERENCE_CMS_LOCALE,
  decodeReference,
  referencesForPath,
  type ScholarlyReference,
} from "@/lib/references";
import { getPublishedCms } from "@/lib/cms.functions";

/** المراجع التي أضافها المسؤولون من /admin/references وتخصّ هذه الصفحة. */
function useCmsReferences(path: string): ScholarlyReference[] {
  const fetchCms = useServerFn(getPublishedCms);
  const { data } = useQuery({
    queryKey: ["cms-references"],
    queryFn: () => fetchCms({ data: { kind: REFERENCE_CMS_KIND, locale: REFERENCE_CMS_LOCALE } }),
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  return (data ?? []).flatMap((entry) => {
    const stored = decodeReference(entry.body ?? "");
    if (!stored || !stored.paths.includes(path)) return [];
    return [
      {
        id: entry.id,
        kind: stored.kind,
        title: { ar: entry.title, en: entry.title },
        author: { ar: stored.author, en: stored.author },
        publisher: stored.publisher,
        year: stored.year,
        url: stored.url,
        paths: stored.paths,
      } satisfies ScholarlyReference,
    ];
  });
}

/**
 * Content provenance bar — who wrote this page, who reviewed it religiously,
 * when it was last reviewed, how many primary sources it cites, and how
 * certain the ruling is. Rendered at the bottom of every content page.
 */
export function TrustBar({ path, lang = "ar" }: { path: string; lang?: "ar" | "en" }) {
  const isAr = lang === "ar";
  const t = getTrust(path);
  const refs = [...referencesForPath(path), ...useCmsReferences(path)];
  const font = isAr ? "font-arabic" : "font-display";

  if (!t) {
    return (
      <section
        dir={isAr ? "rtl" : "ltr"}
        aria-label={isAr ? "حالة مراجعة المحتوى" : "Content review status"}
        className={`max-w-3xl mx-auto mt-16 rounded-xl border border-border/70 bg-muted/30 p-4 text-xs text-muted-foreground ${font}`}
      >
        <span className="inline-flex items-center gap-2">
          <ShieldQuestion className="w-4 h-4 shrink-0" aria-hidden="true" />
          {isAr
            ? "هذه الصفحة لم تُسجَّل بعد في سجلّ المراجعة الشرعيّة. تعامل معها كمسوّدة تعريفيّة، ولا تبنِ عليها حكمًا."
            : "This page is not yet in the review registry. Treat it as an informational draft, not a ruling."}
        </span>
      </section>
    );
  }

  const c = CERTAINTY_LABEL[t.certainty];
  const author = isAr ? t.author : t.authorEn;
  const reviewer = isAr ? t.reviewer : t.reviewerEn;
  const note = isAr ? t.note : t.noteEn;

  return (
    <section
      dir={isAr ? "rtl" : "ltr"}
      aria-label={isAr ? "إسناد المحتوى ومراجعته" : "Content provenance and review"}
      className={`max-w-3xl mx-auto mt-16 rounded-xl border border-gold/30 bg-gold/5 p-5 ${font}`}
    >
      <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-foreground/80 list-none p-0 m-0">
        <li className="inline-flex items-center gap-1.5">
          <PenLine className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
          <span>{isAr ? "كتبه:" : "Written by:"} {author}</span>
        </li>
        {reviewer && (
          <li className="inline-flex items-center gap-1.5">
            <BadgeCheck className="w-3.5 h-3.5 text-emerald" aria-hidden="true" />
            <span>{isAr ? "راجعه شرعيًّا:" : "Reviewed by:"} {reviewer}</span>
          </li>
        )}
        {t.lastReview && (
          <li className="inline-flex items-center gap-1.5">
            <CalendarDays className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
            <span>{isAr ? "آخر مراجعة:" : "Last reviewed:"} <span dir="ltr">{t.lastReview}</span></span>
          </li>
        )}
        {t.sources > 0 && (
          <li className="inline-flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
            <span>{isAr ? `المصادر: ${t.sources}` : `Primary sources: ${t.sources}`}</span>
          </li>
        )}
      </ul>

      <p className="mt-3 text-xs text-foreground/75 leading-relaxed">
        <span className="inline-block rounded-full border border-emerald/40 bg-emerald/10 px-2 py-0.5 text-emerald">
          {isAr ? "درجة اليقين: " : "Certainty: "}{isAr ? c.ar : c.en}
        </span>{" "}
        <span className="text-muted-foreground">{isAr ? c.hint : c.hintEn}</span>
      </p>

      {note && <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{note}</p>}

      {refs.length > 0 && (
        <details className="mt-3 text-xs">
          <summary className="cursor-pointer text-gold hover:underline">
            {isAr ? `المراجع المعتمدة (${refs.length})` : `Cited references (${refs.length})`}
          </summary>
          <ul className="mt-2 space-y-1.5 list-none p-0 text-foreground/75">
            {refs.map((r) => (
              <li key={r.id} className="leading-relaxed">
                <span className="inline-block rounded border border-border/60 px-1.5 py-0.5 text-[10px] text-muted-foreground me-2">
                  {isAr ? REFERENCE_KIND_LABEL[r.kind].ar : REFERENCE_KIND_LABEL[r.kind].en}
                </span>
                {r.url ? (
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold underline">
                    {isAr ? r.title.ar : r.title.en}
                  </a>
                ) : (
                  <span>{isAr ? r.title.ar : r.title.en}</span>
                )}
                <span className="text-muted-foreground">
                  {" — "}
                  {isAr ? r.author.ar : r.author.en}
                  {r.year ? ` (${r.year})` : ""}
                </span>
              </li>
            ))}
          </ul>
        </details>
      )}

      <div className="mt-4 flex flex-wrap gap-3 text-xs">
        <Link
          to="/contact"
          className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 hover:border-gold hover:text-gold transition"
        >
          <Flag className="w-3.5 h-3.5" aria-hidden="true" />
          {isAr ? "أبلغ عن خطأ في هذه الصفحة" : "Report an error on this page"}
        </Link>
        <Link to="/advisory-board" className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 hover:border-gold hover:text-gold transition">
          {isAr ? "من يراجع المحتوى؟" : "Who reviews our content?"}
        </Link>
        <Link to="/corrections" className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 hover:border-gold hover:text-gold transition">
          {isAr ? "سياسة التصحيح" : "Corrections policy"}
        </Link>
      </div>
    </section>
  );
}
