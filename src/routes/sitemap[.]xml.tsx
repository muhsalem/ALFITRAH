import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const origin = `${url.protocol}//${url.host}`;
        const lastmod = new Date().toISOString().split("T")[0];
        const urls = [
          { loc: `${origin}/`, priority: "1.0" },
          { loc: `${origin}/en`, priority: "0.9" },
          { loc: `${origin}/about`, priority: "0.7" },
          { loc: `${origin}/contact`, priority: "0.6" },
          { loc: `${origin}/for-christians`, priority: "0.7" },
          { loc: `${origin}/for-atheists`, priority: "0.7" },
          { loc: `${origin}/women`, priority: "0.8" },
          { loc: `${origin}/women-in-islam`, priority: "0.9" },
          { loc: `${origin}/jihad`, priority: "0.8" },
          { loc: `${origin}/sharia-myths`, priority: "0.8" },
          { loc: `${origin}/science-quran`, priority: "0.9" },
          { loc: `${origin}/slavery-islam`, priority: "0.8" },
          { loc: `${origin}/apostasy-freedom`, priority: "0.8" },
          { loc: `${origin}/hereafter`, priority: "0.9" },
          { loc: `${origin}/qadar`, priority: "0.8" },
          { loc: `${origin}/hadith-authority`, priority: "0.8" },
          { loc: `${origin}/terrorism-islam`, priority: "0.9" },
          { loc: `${origin}/judaism-islam`, priority: "0.9" },
          { loc: `${origin}/hinduism-islam`, priority: "0.9" },
          { loc: `${origin}/buddhism-islam`, priority: "0.9" },
          { loc: `${origin}/atheism-response`, priority: "0.9" },
          { loc: `${origin}/old-testament-violence`, priority: "0.8" },
          { loc: `${origin}/trusted-sources`, priority: "0.7" },
          { loc: `${origin}/advisory-board`, priority: "0.7" },
          { loc: `${origin}/buddy-match`, priority: "0.8" },
          { loc: `${origin}/transparency`, priority: "0.6" },
          { loc: `${origin}/new-muslim/plan`, priority: "0.9" },
          ...Array.from({ length: 40 }, (_, i) => ({
            loc: `${origin}/new-muslim/day/${i + 1}`,
            priority: "0.6",
          })),
          { loc: `${origin}/resources`, priority: "0.8" },
          { loc: `${origin}/journey`, priority: "0.9" },
          { loc: `${origin}/donate`, priority: "0.5" },
          { loc: `${origin}/privacy`, priority: "0.3" },
          { loc: `${origin}/terms`, priority: "0.3" },
          { loc: `${origin}/en/judaism-islam`, priority: "0.9" },
          { loc: `${origin}/en/hinduism-islam`, priority: "0.9" },
          { loc: `${origin}/en/buddhism-islam`, priority: "0.9" },
          { loc: `${origin}/en/atheism-response`, priority: "0.9" },
          { loc: `${origin}/en/old-testament-violence`, priority: "0.8" },
          { loc: `${origin}/en/buddy-match`, priority: "0.8" },
          { loc: `${origin}/en/advisory-board`, priority: "0.7" },
          { loc: `${origin}/en/transparency`, priority: "0.6" },
          { loc: `${origin}/en/science-quran`, priority: "0.9" },
          { loc: `${origin}/en/terrorism-islam`, priority: "0.9" },
          { loc: `${origin}/en/women-in-islam`, priority: "0.9" },
          { loc: `${origin}/en/jihad`, priority: "0.8" },
          { loc: `${origin}/en/sharia-myths`, priority: "0.8" },
          { loc: `${origin}/en/hereafter`, priority: "0.9" },
          { loc: `${origin}/en/qadar`, priority: "0.8" },
          { loc: `${origin}/en/hadith-authority`, priority: "0.8" },
          { loc: `${origin}/en/slavery-islam`, priority: "0.8" },
          { loc: `${origin}/en/apostasy-freedom`, priority: "0.8" },
        ];
        // Deep translations: 4 topics × 8 languages
        for (const lang of ["es","fr","de","pt","ru","hi","zh","ja"]) {
          for (const topic of ["women-in-islam","jihad","science-quran","atheism-response"]) {
            urls.push({ loc: `${origin}/${lang}/${topic}`, priority: "0.7" });
          }
        }
        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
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
