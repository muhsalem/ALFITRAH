import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const origin = `${url.protocol}//${url.host}`;
        const lastmod = new Date().toISOString().split("T")[0];
        const urls = [
          { loc: `${origin}/`, hreflang: "ar" },
          { loc: `${origin}/en`, hreflang: "en" },
        ];
        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${u.loc.endsWith("/") ? "1.0" : "0.9"}</priority>
    <xhtml:link rel="alternate" hreflang="ar" href="${origin}/"/>
    <xhtml:link rel="alternate" hreflang="en" href="${origin}/en"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}/"/>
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
