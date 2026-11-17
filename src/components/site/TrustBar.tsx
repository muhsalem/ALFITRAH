import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { BadgeCheck, CalendarDays, BookOpen, Flag, PenLine, ShieldQuestion } from "lucide-react";
import { CERTAINTY_LABEL, getTrust } from "@/lib/content-trust";
import {
  REFERENCE_CMS_KIND,
  REFERENCE_CMS_LOCALE,
  decodeReference,
  referenceTextForLocale,
  referencesForPath,
  type ScholarlyReference,
} from "@/lib/references";
import { getPublishedCms } from "@/lib/cms.functions";
import { TRUST_UI } from "@/lib/core-page-translations-extra";
import type { TranslationTrust } from "@/lib/page-translations";
import { isReviewableGuidance } from "@/lib/guidance-review";
import { FitrahTrustMark } from "./FitrahTrustMark";

const TRUST_ACTION_UI: Record<string, {
  written: string; reviewed: string; cited: string; report: string; reviewers: string; corrections: string;
}> = {
  ar: { written: "كتبه:", reviewed: "راجعه شرعيًّا:", cited: "المصادر والمراجع المذكورة", report: "أبلغ عن خطأ في هذه الصفحة", reviewers: "من يراجع المحتوى؟", corrections: "سياسة التصحيح" },
  en: { written: "Written by:", reviewed: "Reviewed by:", cited: "Cited references", report: "Report an error on this page", reviewers: "Who reviews our content?", corrections: "Corrections policy" },
  es: { written: "Autoría:", reviewed: "Revisión:", cited: "Referencias citadas", report: "Informar de un error", reviewers: "¿Quién revisa el contenido?", corrections: "Política de correcciones" },
  fr: { written: "Rédaction :", reviewed: "Révision :", cited: "Références citées", report: "Signaler une erreur", reviewers: "Qui révise le contenu ?", corrections: "Politique de correction" },
  de: { written: "Verfasst von:", reviewed: "Geprüft von:", cited: "Zitierte Quellen", report: "Fehler melden", reviewers: "Wer prüft die Inhalte?", corrections: "Korrekturrichtlinie" },
  pt: { written: "Autoria:", reviewed: "Revisão:", cited: "Referências citadas", report: "Comunicar um erro", reviewers: "Quem revisa o conteúdo?", corrections: "Política de correções" },
  ru: { written: "Автор:", reviewed: "Проверил:", cited: "Использованные источники", report: "Сообщить об ошибке", reviewers: "Кто проверяет материалы?", corrections: "Правила исправлений" },
  hi: { written: "लेखक:", reviewed: "समीक्षक:", cited: "उद्धृत संदर्भ", report: "त्रुटि की सूचना दें", reviewers: "सामग्री की समीक्षा कौन करता है?", corrections: "सुधार नीति" },
  zh: { written: "撰写：", reviewed: "审阅：", cited: "引用文献", report: "报告页面错误", reviewers: "谁负责内容审阅？", corrections: "更正政策" },
  ja: { written: "執筆：", reviewed: "監修：", cited: "引用文献", report: "誤りを報告する", reviewers: "誰が内容を監修しますか？", corrections: "訂正方針" },
  az: { written: "كتبه:", reviewed: "راجعه شرعيًّا:", cited: "المصادر والمراجع المذكورة", report: "أبلغ عن خطأ في هذه الصفحة", reviewers: "من يراجع المحتوى؟", corrections: "سياسة التصحيح" },
  tr: { written: "Yazan:", reviewed: "İnceleyen:", cited: "Kaynaklar", report: "Hata bildir", reviewers: "İçeriği kim inceliyor?", corrections: "Düzeltme politikası" },
  id: { written: "Penulis:", reviewed: "Peninjau:", cited: "Rujukan", report: "Laporkan kesalahan", reviewers: "Siapa yang meninjau?", corrections: "Kebijakan koreksi" },
  ur: { written: "تحریر:", reviewed: "نظرثانی:", cited: "حوالہ جات", report: "غلطی کی اطلاع دیں", reviewers: "مواد کا جائزہ کون لیتا ہے؟", corrections: "اصلاح کی پالیسی" },
};

const ORIGINAL_LABEL: Record<string, string> = {
  ar: "النص الأصلي", en: "Original text", az: "النص الأصلي", tr: "Asıl metin", id: "Teks asli", ur: "اصل متن",
  fr: "Texte original", es: "Texto original", de: "Originaltext", pt: "Texto original", ru: "Оригинал", hi: "मूल पाठ", zh: "原文", ja: "原文",
};

const AZ_TRUST = {
  hint: {
    agreed: "مسألة متّفق عليها بين علماء أهل السنّة.",
    disputed: "فيها أكثر من قول معتبر؛ هذا عرض للأقوال لا فتوى ملزمة.",
    informational: "تعريف عام لا فتوى. اسأل عالمًا مؤهلًا في حالتك.",
  } as Record<string, string>,
  unregistered: "هذه الصفحة لم تُسجَّل بعد في سجلّ المراجعة الشرعيّة. تعامل معها كمسوّدة تعريفيّة، ولا تبنِ عليها حكمًا.",
  aria: "إسناد المحتوى ومراجعته",
  ariaPending: "حالة مراجعة المحتوى",
};

/** المراجع التي أضافها المسؤولون من /admin/references وتخصّ هذه الصفحة. */
export function useCmsReferences(path: string): ScholarlyReference[] {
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
export function TrustBar({ path, lang = "ar", translationPending = false, reviewTrust }: { path: string; lang?: string; translationPending?: boolean; reviewTrust?: TranslationTrust | null }) {
  const isAr = lang === "ar" || lang === "ur" || lang === "az";
  const labels = TRUST_UI[lang] ?? TRUST_UI.en;
  const actions = TRUST_ACTION_UI[lang] ?? TRUST_ACTION_UI.en;
  const canonicalPath = path.replace(/^\/(?:en|es|fr|de|pt|ru|hi|zh|ja|az|tr|id|ur)(?=\/)/, "");
  const t = getTrust(canonicalPath);
  const refs = [...referencesForPath(canonicalPath), ...useCmsReferences(canonicalPath)];
  const font = isAr ? "font-arabic" : "font-display";

  if (!t) {
    return (
      <><FitrahTrustMark lang={lang} /><section
        dir={isAr ? "rtl" : "ltr"}
        aria-label={lang === "az" ? AZ_TRUST.ariaPending : isAr ? "حالة مراجعة المحتوى" : "Content review status"}
        className={`max-w-3xl mx-auto mt-16 rounded-xl border border-border/70 bg-muted/30 p-4 text-xs text-muted-foreground ${font}`}
      >
        <span className="inline-flex items-center gap-2">
          <ShieldQuestion className="w-4 h-4 shrink-0" aria-hidden="true" />
          {lang === "az" ? AZ_TRUST.unregistered : isAr
            ? "بانتظار المراجعة البشرية والشرعية الموثّقة. هذه الصفحة لم تُسجَّل بعد في سجلّ المراجعة الشرعيّة؛ تعامل معها كمسوّدة تعريفيّة، لا فتوى."
            : "Documented human and scholarly review is pending. This page is not yet in the review registry; treat it as an informational draft, not a ruling."}
        </span>
      </section></>
    );
  }

  const c = CERTAINTY_LABEL[t.certainty];
  const author = lang === "az" && /AI-assisted/i.test(t.authorEn ?? "") ? "نص بمساعدة الذكاء الاصطناعي" : isAr ? t.author : t.authorEn;
  const requiresReview = isReviewableGuidance(canonicalPath.slice(1)) && !reviewTrust;
  const reviewer = translationPending || requiresReview ? null : reviewTrust?.reviewer || (isAr ? t.reviewer : t.reviewerEn);
  const reviewDate = requiresReview ? null : reviewTrust?.reviewedAt || t.lastReview;
  const note = reviewTrust ? null : isAr ? t.note : t.noteEn;

  return (
    <><FitrahTrustMark lang={lang} /><section
      dir={isAr ? "rtl" : "ltr"}
      aria-label={lang === "az" ? AZ_TRUST.aria : isAr ? "إسناد المحتوى ومراجعته" : "Content provenance and review"}
      className={`max-w-3xl mx-auto mt-16 rounded-xl border border-gold/30 bg-gold/5 p-5 ${font}`}
    >
      <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-foreground/80 list-none p-0 m-0">
        <li className="inline-flex items-center gap-1.5">
          <PenLine className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
           <span>{actions.written} {author}</span>
        </li>
        {reviewer && (
          <li className="inline-flex items-center gap-1.5">
            <BadgeCheck className="w-3.5 h-3.5 text-emerald" aria-hidden="true" />
             <span>{actions.reviewed} {reviewer}</span>
          </li>
        )}
        {reviewDate && !translationPending && (
          <li className="inline-flex items-center gap-1.5">
            <CalendarDays className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
             <span>{labels.date} <span dir="ltr">{reviewDate}</span></span>
          </li>
        )}
        {t.sources > 0 && !translationPending && (
          <li className="inline-flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
             <span>{labels.sources} {t.sources}</span>
          </li>
        )}
      </ul>

      {reviewTrust?.review && <p className="mt-3 text-xs text-emerald">مراجَع بشريًا وشرعيًا · المراجع البشري: {reviewTrust.review.humanReviewer} · مؤهل المراجع الشرعي: {reviewTrust.review.scholarlyQualification}</p>}

      <p className="mt-3 text-xs text-foreground/75 leading-relaxed">
        <span className="inline-block rounded-full border border-emerald/40 bg-emerald/10 px-2 py-0.5 text-emerald">
           {labels.certainty} {labels.cert[t.certainty]}
        </span>{" "}
        <span className="text-muted-foreground">{lang === "az" ? AZ_TRUST.hint[t.certainty] ?? c.hintEn : isAr ? c.hint : c.hintEn}</span>
      </p>

      {translationPending && <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{lang === "az" ? "المراجعة الشرعيّة لهذه الترجمة لم تتم بعد؛ المصادر والتوثيق يخصّان النص الأصلي." : lang === "tr" ? "Bu çevirinin ayrıca ilmî incelemesi yapılmadı; kaynaklar ve kayıt asıl metne aittir." : lang === "id" ? "Terjemahan ini belum ditinjau secara keilmuan; sumber dan catatan peninjauan berlaku untuk teks asli." : "اس ترجمے کا الگ علمی جائزہ ابھی نہیں ہوا؛ مآخذ اور توثیق اصل متن سے متعلق ہیں۔"}</p>}
      {requiresReview && <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{isAr ? "بانتظار المراجعة البشرية والشرعية الموثّقة؛ تحسين الصياغة وإيراد المصادر لا يعنيان اعتماد النص." : "Documented human and scholarly review is pending; wording improvements and citations do not constitute approval."}</p>}
      {note && <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{note}</p>}

      {refs.length > 0 && (
        <details className="mt-3 text-xs">
          <summary className="cursor-pointer text-gold hover:underline">
             {actions.cited} ({refs.length})
          </summary>
          <ul className="mt-2 space-y-1.5 list-none p-0 text-foreground/75">
             {refs.map((r) => {
               const referenceText = lang === "az" ? referenceTextForLocale(r, "ar") : referenceTextForLocale(r, lang);
               return <li key={r.id} className="leading-relaxed">
                <span className="inline-block rounded border border-border/60 px-1.5 py-0.5 text-[10px] text-muted-foreground me-2">
                   {labels.kind[r.kind]}
                </span>
                {r.url ? (
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold underline">
                     {referenceText.title}
                  </a>
                ) : (
                   <span>{referenceText.title}</span>
                )}
                <span className="text-muted-foreground">
                  {" — "}
                   {referenceText.author}
                  {r.year ? ` (${r.year})` : ""}
                </span>
                {r.url && (
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="ms-2 inline-flex items-center rounded-full border border-gold/40 px-2 py-0.5 text-[10px] text-gold hover:bg-gold/10">
                    {ORIGINAL_LABEL[lang] ?? ORIGINAL_LABEL.en} ↗
                  </a>
                )}
                {lang !== "ar" && lang !== "az" && (() => {
                  const az = referenceTextForLocale(r, "az");
                  return az.title !== referenceText.title ? (
                    <span lang="ar-Latn" dir="ltr" className="block text-[11px] text-muted-foreground">Arabizi: {az.title} — {az.author}</span>
                  ) : null;
                })()}
               </li>;
             })}
          </ul>
        </details>
      )}

      <div className="mt-4 flex flex-wrap gap-3 text-xs">
        <Link
          to="/contact"
          className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 hover:border-gold hover:text-gold transition"
        >
          <Flag className="w-3.5 h-3.5" aria-hidden="true" />
           {actions.report}
        </Link>
        <Link to="/advisory-board" className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 hover:border-gold hover:text-gold transition">
           {actions.reviewers}
        </Link>
        <Link to="/corrections" className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 hover:border-gold hover:text-gold transition">
           {actions.corrections}
        </Link>
      </div>
    </section></>
  );
}
