import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { EVENTS } from "../src/data/events.js";
import { eventPath, publicEventUrl, SITE_ORIGIN } from "../src/lib/event-links.mjs";

const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapeHtml = (value) => value.replace(/[&<>"']/g, (char) => entities[char]);
const meta = (property, value) => `  <meta property="${property}" content="${escapeHtml(value)}">`;
const oneLine = (value) => value.replace(/\s+/g, " ").trim();
const SITE_NAME = "Oratorio PerDiQua - ODV";
const fullDate = new Intl.DateTimeFormat("it-IT", { dateStyle: "full", timeZone: "UTC" });

// Data, ora e luogo davanti alla descrizione: compaiono nei risultati di ricerca e nelle anteprime.
const describeEvent = (event) => {
  const date = fullDate.format(new Date(`${event.date}T00:00:00Z`));
  const when = [date.charAt(0).toUpperCase() + date.slice(1), event.time && `ore ${event.time}`, event.place]
    .filter(Boolean)
    .join(", ");
  return oneLine(`${when}. ${event.description ?? ""}`);
};

export function generateEventPages(docs) {
  for (const event of EVENTS) {
    const url = publicEventUrl(event.slug);
    const detail = `../../#${eventPath(event.slug)}`;
    const poster = event.shareImage ?? event.poster;
    const title = escapeHtml(event.title);
    const description = describeEvent(event);
    const tags = [
      meta("og:type", "website"),
      meta("og:locale", "it_IT"),
      meta("og:site_name", SITE_NAME),
      meta("og:title", event.title),
      meta("og:description", description),
      meta("og:url", url),
    ];
    if (poster) {
      tags.push(meta("og:image", new URL(poster, SITE_ORIGIN).href));
      tags.push(meta("og:image:alt", event.posterAlt ?? event.title));
    }

    const folder = join(docs, "eventi", encodeURIComponent(event.slug));
    mkdirSync(folder, { recursive: true });
    writeFileSync(join(folder, "index.html"), `<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} · ${SITE_NAME}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${escapeHtml(url)}">
${tags.join("\n")}
  <script>location.replace(${JSON.stringify(detail)});</script>
</head>
<body>
  <h1>${title}</h1>
  <p>${escapeHtml(description)}</p>
  <a href="${escapeHtml(detail)}">Apri il dettaglio dell’evento</a>
</body>
</html>
`);
  }
}
