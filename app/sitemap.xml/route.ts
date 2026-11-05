import { business } from "../site-content";
import { indexablePaths } from "../service-guides";
import { CONTENT_UPDATED } from "@/lib/seo";

export function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexablePaths.map((path) => `  <url>
    <loc>${business.website}${path}</loc>
    <lastmod>${CONTENT_UPDATED}</lastmod>
  </url>`).join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: { "content-type": "application/xml; charset=utf-8" },
  });
}
