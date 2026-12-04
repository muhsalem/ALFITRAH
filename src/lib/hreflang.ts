import { langPath } from "@/lib/lang-pref";

// Every language that has a landing page. Order matters only for output
// stability; `ar` is the x-default (root) version of the site.
export const SITE_LANGS = [
  "ar", "en", "es", "fr", "de", "pt", "ru", "hi", "zh", "ja",
  "el", "tr", "id", "ur", "sw", "ko", "bn", "fa", "tl", "vi", "th", "it", "pa", "mr", "te", "ta",
  "gu", "kn", "ml", "uk", "pl", "nl", "ha", "am",
  "my", "km", "lo", "ne", "si", "mn", "cs", "hu", "sk", "ro", "qu", "gn",
] as const;

export type SiteLang = (typeof SITE_LANGS)[number];

/**
 * Full, self-consistent hreflang cluster for the language landing pages.
 * Every page in the cluster lists every other page plus itself and
 * x-default — which is exactly what sitemap.xml emits, so no conflicts.
 */
export function landingAlternates() {
  const links: { rel: string; hreflang: string; href: string }[] =
    SITE_LANGS.map((l) => ({
      rel: "alternate",
      hreflang: l as string,
      href: langPath(l),
    }));
  links.push({ rel: "alternate", hreflang: "x-default", href: "/" });
  return links;
}

/** Head links (canonical + full hreflang cluster) for a landing page. */
export function landingHeadLinks(code: SiteLang) {
  return [{ rel: "canonical", href: langPath(code) }, ...landingAlternates()];
}

/** hreflang cluster for a deep topic translated into `langs`. */
export function topicAlternates(slug: string, langs: readonly string[]) {
  const href = (l: string) => (l === "ar" ? `/${slug}` : `/${l}/${slug}`);
  const links: { rel: string; hreflang: string; href: string }[] = langs.map((l) => ({
    rel: "alternate",
    hreflang: l,
    href: href(l),
  }));
  links.push({ rel: "alternate", hreflang: "x-default", href: href("ar") });
  return links;
}

/** Languages the deep topic pages are translated into. */
export const DEEP_HREFLANGS = [
  "ar", "en", "es", "fr", "de", "pt", "ru", "hi", "zh", "ja", "az", "tr", "id", "ur",
] as const;
