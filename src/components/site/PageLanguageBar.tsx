import { Link } from "@tanstack/react-router";
import { Languages } from "lucide-react";
import { TRANSLATABLE_PAGES, TRANSLATION_LOCALES } from "@/lib/page-translations";
import { splitByFocus } from "@/lib/lang-pref";

/** Map a live route to its translation slug, e.g. /en/about -> about. */
export function slugForPath(path: string): string | null {
  const clean = path.replace(/^\/(en|fr|az|es|pt|de|ru|tr|id|hi|ur|zh)\//, "/");
  return TRANSLATABLE_PAGES.find((p) => p.path === clean)?.slug ?? null;
}

/**
 * Language strip shown under content pages: links each of the twelve
 * programme languages to the human translation stored in the CMS.
 */
export function PageLanguageBar({ path, lang = "ar" }: { path: string; lang?: "ar" | "en" }) {
  const slug = slugForPath(path);
  if (!slug) return null;
  const isAr = lang === "ar";
  const page = TRANSLATABLE_PAGES.find((p) => p.slug === slug);
  if (!page) return null;

  const { focus, drafts } = splitByFocus(TRANSLATION_LOCALES, (l) => l.id);
  const chips = (list: typeof TRANSLATION_LOCALES) => (
    <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
      {list.map((l) => (
        <li key={l.id}>
          <Link
            to="/t/$locale/$slug"
            params={{ locale: l.id, slug }}
            className="inline-block rounded-full border border-border px-3 py-1 text-xs hover:border-gold hover:text-gold transition"
          >
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <nav
      dir={isAr ? "rtl" : "ltr"}
      aria-label={isAr ? "لغات هذه الصفحة" : "Languages for this page"}
      className={`max-w-3xl mx-auto mt-6 rounded-xl border border-border/70 bg-muted/20 p-4 ${isAr ? "font-arabic" : "font-display"}`}
    >
      <p className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
        <Languages className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
        {isAr ? `اقرأ «${page.titleAr}» بلغتك` : `Read “${page.titleEn}” in your language`}
      </p>
      {chips(focus)}
      <details className="mt-3">
        <summary className="cursor-pointer text-xs text-muted-foreground hover:text-gold transition">
          {isAr
            ? `لغات أخرى (${drafts.length}) — مسودات بانتظار المراجعة`
            : `More languages (${drafts.length}) — drafts awaiting review`}
        </summary>
        <div className="mt-3">{chips(drafts)}</div>
      </details>
    </nav>
  );
}
