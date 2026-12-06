import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { BadgeCheck, CalendarDays, BookOpen } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { useCmsReferences } from "@/components/site/TrustBar";
import { PageLanguageBar } from "@/components/site/PageLanguageBar";
import { FitrahTrustMark } from "@/components/site/FitrahTrustMark";
import { getPublishedCms } from "@/lib/cms.functions";
import {
  TRANSLATABLE_PAGES,
  TRANSLATION_LOCALES,
  decodeTrust,
} from "@/lib/page-translations";
import { CERTAINTY_LABEL } from "@/lib/content-trust";
import { getCorePageTranslation } from "@/lib/core-page-translations";
import { TRUST_UI } from "@/lib/core-page-translations-extra";
import { referenceTextForLocale, referencesForPath } from "@/lib/references";
import { pendingReviewNotice } from "@/lib/review-notice";
import { hasCompletedReview } from "@/lib/guidance-review";

export const Route = createFileRoute("/t/$locale/$slug")({
  beforeLoad: ({ params }) => {
    const okLocale = params.locale === "az" || TRANSLATION_LOCALES.some((l) => l.id === params.locale);
    const okSlug = TRANSLATABLE_PAGES.some((p) => p.slug === params.slug);
    if (!okLocale || !okSlug) throw notFound();
  },
  head: ({ params }) => {
    const page = TRANSLATABLE_PAGES.find((p) => p.slug === params.slug);
    const bundled = getCorePageTranslation(params.slug, params.locale);
    const isArabic = params.locale === "ar" || params.locale === "az";
    const title = `${bundled?.title ?? (isArabic ? page?.titleAr : page?.titleEn) ?? "Page"} — ${isArabic ? "الفطرة" : "Al-Fitrah"}`;
    const description = bundled?.summary ?? `Explore ${page?.titleEn ?? "Islam"} in ${params.locale} on Al-Fitrah, with sources and translation provenance.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <main className="min-h-screen grid place-items-center p-8 text-center font-arabic">
      <p className="text-muted-foreground">هذه الصفحة أو اللغة غير متاحة للترجمة.</p>
    </main>
  ),
  errorComponent: () => (
    <main className="min-h-screen grid place-items-center p-8 text-center font-arabic">
      <p className="text-muted-foreground">تعذّر تحميل الترجمة الآن. حاول لاحقًا.</p>
    </main>
  ),
  component: TranslatedPage,
});

function TranslatedPage() {
  const { locale: requestedLocale, slug } = Route.useParams();
  const locale = requestedLocale === "az" ? "ar" : requestedLocale;
  const page = TRANSLATABLE_PAGES.find((p) => p.slug === slug);
  const meta = TRANSLATION_LOCALES.find((l) => l.id === locale);
  const fetchCms = useServerFn(getPublishedCms);

  const { data, isLoading } = useQuery({
    queryKey: ["cms-translation", locale, slug],
    queryFn: () =>
      Promise.race([
        fetchCms({ data: { kind: "article", locale } }).catch(() => []),
        new Promise<[]>((r) => setTimeout(() => r([]), 6000)),
      ]),
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  const cmsRefs = useCmsReferences(page?.path ?? "");
  if (!page || !meta) return null;
  const entry = (data ?? []).find((e) => e.slug === slug);
  const fallback = getCorePageTranslation(slug, locale);
  const decoded = entry ? decodeTrust(entry.body ?? "") : null;
  const trust = decoded?.trust ?? fallback?.trust ?? null;
  const title = entry?.title ?? fallback?.title ?? page.titleEn;
  const summary = entry?.summary ?? fallback?.summary ?? null;
  const text = decoded?.text ?? fallback?.body ?? "";
  const paragraphs = text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const labels = TRUST_UI[locale] ?? TRUST_UI.en;
  if (!labels) return null;
  const approved = !!entry && hasCompletedReview(trust, entry.title, entry.summary, text);
  const reviewNote = !approved ? pendingReviewNotice(locale, fallback?.reviewNote) : null;
  const refs = [...referencesForPath(page.path), ...cmsRefs];

  return (
    <div lang={locale} dir={meta.dir} className={`min-h-screen bg-background ${locale === "ar" ? "font-arabic" : ""}`}>
      <SiteHeader lang={locale === "ar" ? "ar" : "en"} />
      <main id="main-content" className="pt-28 pb-24 px-6">
        <header className="max-w-3xl mx-auto text-center mb-10">
          <p className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4">{meta.label}</p>
          <p className="mb-3 text-xs text-muted-foreground">
            {labels.contentType} <span className="text-foreground/80">{labels.dawahGuidance}</span>
          </p>
          <h1 className="text-3xl md:text-5xl font-bold text-primary leading-tight">
            {title}
          </h1>
          {summary && (
            <p className="mt-4 text-base text-foreground/75 leading-loose">{summary}</p>
          )}
        </header>

        {reviewNote && <p role="status" className="max-w-3xl mx-auto mb-6 border-s-2 border-gold ps-4 text-sm text-foreground leading-relaxed">{reviewNote}</p>}

        <div className="max-w-3xl mx-auto space-y-4">
          {isLoading && !fallback && <p className="text-center text-muted-foreground text-sm">…</p>}
          {!isLoading && !entry && !fallback && (
            <div className="rounded-xl border border-border/70 bg-muted/30 p-5 text-sm text-muted-foreground text-center">
              <p>
                This page has not been translated into {meta.label} yet. Read the original instead:
              </p>
              <Link to={page.path} className="mt-3 inline-block text-gold hover:underline">
                {page.titleAr} · {page.titleEn}
              </Link>
            </div>
          )}
          {paragraphs.map((p, i) => (
            <p key={i} className="text-foreground/85 leading-loose whitespace-pre-line">
              {p}
            </p>
          ))}
        </div>

        <div className="max-w-3xl mx-auto mt-10"><FitrahTrustMark lang={locale} /></div>
        {trust && (
          <section
            aria-label={locale === "ar" ? "إسناد المحتوى ومراجعته" : "Translation provenance"}
            className="max-w-3xl mx-auto mt-12 rounded-xl border border-gold/30 bg-gold/5 p-5 text-xs text-foreground/80"
          >
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 list-none p-0 m-0">
              {trust.translator && (
                <li className="inline-flex items-center gap-1.5">
                  <BadgeCheck className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  <span>{labels.translated} {trust.translator}</span>
                </li>
              )}
              {trust.reviewer && approved && (
                <li className="inline-flex items-center gap-1.5">
                  <BadgeCheck className="w-3.5 h-3.5 text-emerald" aria-hidden="true" />
                  <span>{labels.reviewed} {trust.reviewer}</span>
                </li>
              )}
              {trust.reviewedAt && approved && (
                <li className="inline-flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  <span>{labels.date} <span dir="ltr">{trust.reviewedAt}</span></span>
                </li>
              )}
              {trust.sources > 0 && (
                <li className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  <span>{labels.sources} {trust.sources}</span>
                </li>
              )}
            </ul>
            {approved && trust.review && <p className="mt-3 text-emerald">{locale === "tr" ? "İnsan ve ilmî inceleme tamamlandı" : locale === "id" ? "Peninjauan manusia dan keilmuan selesai" : locale === "ur" ? "انسانی اور شرعی جائزہ مکمل" : "مراجَع بشريًا وشرعيًا"} · {trust.review.humanReviewer} · {trust.review.scholarlyQualification}</p>}
            <p className="mt-3">
              <span className="inline-block rounded-full border border-border bg-muted/30 px-2 py-0.5 text-foreground">
                {labels.certainty} {labels.cert[trust.certainty]}
              </span>{" "}
              {(locale === "ar" || locale === "en") && (
                <span className="text-muted-foreground">{locale === "ar" ? CERTAINTY_LABEL[trust.certainty].hint : CERTAINTY_LABEL[trust.certainty].hintEn}</span>
              )}
            </p>
            {reviewNote && <p className="mt-3 text-muted-foreground leading-relaxed">{reviewNote}</p>}
            {refs.length > 0 && (
              <div className="mt-4 pt-3 border-t border-gold/20">
                <p className="font-bold mb-2">{labels.refs}</p>
                <ul className="space-y-1 list-none p-0 m-0">
                  {refs.map((r) => {
                    const referenceText = referenceTextForLocale(r, locale);
                    return (
                      <li key={r.id}>
                        <span className="text-gold">{labels.kind[r.kind]}</span> — {r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-gold">{referenceText.title}</a> : referenceText.title} · {referenceText.author}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </section>
        )}

        <div className="max-w-3xl mx-auto mt-5 text-center text-xs text-muted-foreground">
          <Link to={page.path} className="text-gold hover:underline">
            {labels.original}
          </Link>
        </div>

        <PageLanguageBar path={page.path} lang={locale === "ar" ? "ar" : "en"} />
      </main>
      <SiteFooter lang={locale === "ar" ? "ar" : "en"} />
    </div>
  );
}
