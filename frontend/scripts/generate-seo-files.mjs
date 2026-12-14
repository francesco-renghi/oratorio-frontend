import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { SITE_ORIGIN } from "../src/lib/event-links.mjs";

// robots.txt e sitemap.xml per i motori di ricerca.
// La mappa elenca la homepage e le pagine statiche generate (Libro, Teatro, spettacoli, eventi):
// gli indirizzi /#/ condividono il documento della homepage e non possono comparirvi.
export function generateSeoFiles(docs, pageUrls) {
  const urls = [`${SITE_ORIGIN}/`, ...pageUrls];
  const escapeXml = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;");

  writeFileSync(
    join(docs, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join("\n")}
</urlset>
`,
  );

  writeFileSync(
    join(docs, "robots.txt"),
    `User-agent: *
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`,
  );
}
