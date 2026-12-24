import { createFileRoute } from "@tanstack/react-router";
import { FUNDRAISING_PAUSED, isFundraisingPath } from "@/lib/fundraising";
import { GLOSSARY_TERMS } from "@/lib/glossary-terms";
import { SITE_LANGS, DEEP_HREFLANGS, topicAlternates } from "@/lib/hreflang";
import { BOOKS } from "@/lib/books";

// Multilingual sitemap with hreflang alternates.
// Languages that have dedicated landing pages under /<lang>.
const LANGS = SITE_LANGS;
type Lang = (typeof LANGS)[number];

// Topics translated across languages (deep-content).
const DEEP_TOPICS = [
  "women-in-islam",
  "jihad",
  "science-quran",
  "atheism-response",
] as const;

// Topics that exist in ar (root) + en only.
const EN_TOPICS = [
  "judaism-islam",
  "hinduism-islam",
  "buddhism-islam",
  "atheism-response",
  "old-testament-violence",
  "buddy-match",
  "advisory-board",
  "transparency",
  "why-bayyinah",
  "science-quran",
  "terrorism-islam",
  "women-in-islam",
  "jihad",
  "sharia-myths",
  "hereafter",
  "qadar",
  "hadith-authority",
  "slavery-islam",
  "apostasy-freedom",
] as const;

// Arabic-only routes (base site).
const AR_ROUTES = [
  "/",
  "/explore",
  "/patience",
  "/battles",
  "/ghurba",
  "/books",
  ...BOOKS.map((book) => `/books/${book.id}`),
  "/questions",
  "/ask",
  "/objections",
  "/learning-path",
  "/favorites",
  "/guidance-session",

  "/new-muslim-hub",
  "/prayer",
  "/taharah",
  "/fasting",
  "/akhlaq",
  "/seerah",
  "/sahabah",
  "/tell-family",
  "/zakat",
  "/about",
  "/contact",
  "/for-christians",
  "/for-atheists",
  "/women",
  "/women-in-islam",
  "/jihad",
  "/sharia-myths",
  "/science-quran",
  "/slavery-islam",
  "/apostasy-freedom",
  "/hereafter",
  "/qadar",
  "/hadith-authority",
  "/terrorism-islam",
  "/judaism-islam",
  "/hinduism-islam",
  "/buddhism-islam",
  "/atheism-response",
  "/old-testament-violence",
  "/why-bayyinah",
  "/trusted-sources",
  "/advisory-board",
  "/buddy-match",
  "/transparency",
  "/transparency-board",
  "/reports",
  "/waqf",
  "/waqf-plans",
  "/new-muslim/plan",
  "/resources",
  "/journey",
  "/donate",
  "/privacy",
  "/terms",
  "/reflect",
  "/seeking-meaning",
  "/agnostic",
  "/playbook",
  "/ai-policy",
  "/safeguarding",
  "/corrections",
  "/privacy-settings",
  "/islam-10",
  "/return-to-allah",
  "/steadfast",
  "/glossary",
  ...GLOSSARY_TERMS.map((t) => `/glossary/${t.slug}`),
  "/quran-first-time",
  "/stories",
  "/map",
  "/where-are-you",
  "/en/where-are-you",
  "/en/about",
  "/en/faq-non-muslims",
  "/en/prayer",
  "/en/quran-first-time",
  "/en/tell-family",
  "/en/objections",
  "/en/islam-10",
  "/en/return-to-allah",
  "/en/steadfast",
  "/fr/where-are-you",
  "/fr/islam-10",
  "/fr/return-to-allah",
  "/fr/steadfast",
] as const;

function langHref(origin: string, lang: Lang, path: string) {
  if (lang === "ar") return `${origin}${path}`;
  // Language landings live at /<lang>
  if (path === "/") return `${origin}/${lang}`;
  return `${origin}/${lang}${path}`;
}

interface Entry {
  loc: string;
  priority: string;
  alternates?: { lang: string; href: string }[];
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const origin = `${url.protocol}//${url.host}`;
        const lastmod = new Date().toISOString().split("T")[0];
        const entries: Entry[] = [];

        // Home + language landings with hreflang alternates.
        {
          const alternates = LANGS.map((l) => ({
            lang: l === "ar" ? "ar" : l,
            href: langHref(origin, l, "/"),
          }));
          alternates.push({ lang: "x-default", href: `${origin}/` });
          entries.push({ loc: `${origin}/`, priority: "1.0", alternates });
          for (const l of LANGS.filter((x) => x !== "ar")) {
            entries.push({
              loc: `${origin}/${l}`,
              priority: "0.9",
              alternates,
            });
          }
        }

        // Arabic-only routes
        for (const p of AR_ROUTES) {
          if (FUNDRAISING_PAUSED && isFundraisingPath(p)) continue;
          if (p === "/") continue;
          entries.push({ loc: `${origin}${p}`, priority: "0.7" });
        }

        // Deep topics — ar + en + 12 languages
        for (const topic of DEEP_TOPICS) {
          const alts = topicAlternates(topic, DEEP_HREFLANGS).map((link) => ({
            lang: link.hreflang,
            href: `${origin}${link.href}`,
          }));
          entries.push({ loc: `${origin}/${topic}`, priority: "0.8", alternates: alts });
          entries.push({ loc: `${origin}/en/${topic}`, priority: "0.8", alternates: alts });
          for (const l of DEEP_HREFLANGS.filter((lang) => lang !== "ar" && lang !== "en")) {
            entries.push({
              loc: `${origin}/${l}/${topic}`,
              priority: "0.7",
              alternates: alts,
            });
          }
        }

        // EN topics that don't appear in DEEP_TOPICS (ar + en only)
        for (const t of EN_TOPICS) {
          if (DEEP_TOPICS.includes(t as any)) continue;
          const alts = [
            { lang: "ar", href: `${origin}/${t}` },
            { lang: "en", href: `${origin}/en/${t}` },
            { lang: "x-default", href: `${origin}/${t}` },
          ];
          entries.push({ loc: `${origin}/en/${t}`, priority: "0.8", alternates: alts });
        }

        // New-muslim 40-day plan
        for (let i = 1; i <= 40; i++) {
          entries.push({ loc: `${origin}/new-muslim/day/${i}`, priority: "0.6" });
        }

        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Array.from(new Map(entries.map((entry) => [entry.loc, entry])).values())
  .map((u) => {
    const alts = (u.alternates ?? [])
      .map(
        (a) =>
          `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${a.href}"/>`,
      )
      .join("\n");
    return `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${u.priority}</priority>
${alts}
  </url>`;
  })
  .join("\n")}
</urlset>`;
        return new Response(body, {
          status: 200,
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
