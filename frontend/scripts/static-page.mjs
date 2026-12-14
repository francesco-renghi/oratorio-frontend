import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SITE_ORIGIN } from "../src/lib/event-links.mjs";

// Pagina statica in docs/<segments>/index.html: titolo, descrizione e anteprima
// per i social, poi rimanda alla pagina del sito con l’indirizzo /#/.
export const SITE_NAME = "Oratorio PerDiQua - ODV";

const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const escapeHtml = (value) => value.replace(/[&<>"']/g, (char) => entities[char]);
export const oneLine = (value) => value.replace(/\s+/g, " ").trim();
const meta = (property, value) => `  <meta property="${property}" content="${escapeHtml(value)}">`;

export const staticPageUrl = (segments) =>
  `${SITE_ORIGIN}/${segments.map(encodeURIComponent).join("/")}/`;

export function writeStaticPage(docs, { segments, hashPath, title, description, image, imageAlt, linkText }) {
  const url = staticPageUrl(segments);
  const detail = `${"../".repeat(segments.length)}#${hashPath}`;
  const tags = [
    meta("og:type", "website"),
    meta("og:locale", "it_IT"),
    meta("og:site_name", SITE_NAME),
    meta("og:title", title),
    meta("og:description", description),
    meta("og:url", url),
  ];
  if (image) {
    tags.push(meta("og:image", new URL(image, SITE_ORIGIN).href));
    tags.push(meta("og:image:alt", imageAlt ?? title));
  }

  const folder = join(docs, ...segments.map(encodeURIComponent));
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "index.html"), `<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)} · ${SITE_NAME}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${escapeHtml(url)}">
${tags.join("\n")}
  <script>location.replace(${JSON.stringify(detail)});</script>
</head>
<body>
  <h1>${escapeHtml(title)}</h1>
  <p>${escapeHtml(description)}</p>
  <a href="${escapeHtml(detail)}">${escapeHtml(linkText)}</a>
</body>
</html>
`);
  return url;
}
