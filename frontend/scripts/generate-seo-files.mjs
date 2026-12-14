import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { EVENTS } from "../src/data/events.js";
import { publicEventUrl, SITE_ORIGIN } from "../src/lib/event-links.mjs";

// robots.txt e sitemap.xml per i motori di ricerca.
// Le pagine interne (#/libro, #/teatro…) condividono l’indirizzo della homepage:
// nella mappa compaiono solo la homepage e le pagine statiche degli eventi.
export function generateSeoFiles(docs) {
  const urls = [`${SITE_ORIGIN}/`, ...EVENTS.map((event) => publicEventUrl(event.slug))];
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
