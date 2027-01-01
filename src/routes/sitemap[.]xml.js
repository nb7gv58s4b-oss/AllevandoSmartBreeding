import { createFileRoute } from "@tanstack/react-router";

const PATHS = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/prodotti", priority: "0.9", changefreq: "weekly" },
  { path: "/come-funziona", priority: "0.8", changefreq: "monthly" },
  { path: "/tecnologia", priority: "0.7", changefreq: "monthly" },
  { path: "/chi-siamo", priority: "0.6", changefreq: "monthly" },
  { path: "/contatti", priority: "0.6", changefreq: "monthly" },
  { path: "/faq", priority: "0.5", changefreq: "monthly" },
  { path: "/privacy", priority: "0.2", changefreq: "yearly" },
  { path: "/cookie-policy", priority: "0.2", changefreq: "yearly" },
];
const LOCALES = ["en", "es", "fr", "de", "pt"];
const localized = (path, locale) => `/${locale}${path === "/" ? "" : path}`;

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const lastmod = new Date().toISOString().slice(0, 10);
        const urls = PATHS.flatMap((item) => {
          const versions = [{ lang: "it", path: item.path }, ...LOCALES.map((lang) => ({ lang, path: localized(item.path, lang) }))];
          return versions.map((version) => {
            const alternates = versions.map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt.lang}" href="${origin}${alt.path}" />`).join("\n");
            const defaultLink = `    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${item.path}" />`;
            return `  <url>\n    <loc>${origin}${version.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${item.changefreq}</changefreq>\n    <priority>${version.lang === "it" ? item.priority : (Number(item.priority) * 0.9).toFixed(1)}</priority>\n${alternates}\n${defaultLink}\n  </url>`;
          });
        }).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
