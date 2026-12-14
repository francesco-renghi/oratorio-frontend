import "./json-modules.mjs";
import { mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { THUMB_DIR, THUMB_WIDTHS, thumbPath } from "../src/lib/thumbs.mjs";

// Crea le versioni piccole di locandine degli eventi, copertina del libro, foto delle attività
// e della galleria della homepage
// (vedi src/lib/thumbs.mjs).
// L'originale non viene toccato: resta quello mostrato nel dettaglio e quando si ingrandisce.
// Le proporzioni restano quelle dell'originale (nessun ritaglio) e una versione già aggiornata
// non viene rifatta, così la build resta veloce.

const frontend = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(frontend, "public");

const { EVENTS } = await import("../src/data/events.js");
const { LIBRO } = await import("../src/data/libro.js");
const { ACTIVITIES, GALLERY } = await import("../src/lib/content.js");

const jobs = new Map();
const add = (src, kind) => {
  if (src) for (const width of THUMB_WIDTHS[kind]) jobs.set(thumbPath(src, width), { src, width });
};
EVENTS.forEach((event) => add(event.poster, "poster"));
add(LIBRO.cover, "cover");
// Solo le foto caricate nel sito: quelle di Unsplash hanno già le loro versioni ridotte.
ACTIVITIES.forEach((activity) => /^https?:/.test(activity.img) || add(activity.img, "photo"));
GALLERY.forEach((item) => /^https?:/.test(item.src) || add(item.src, "photo"));

const mtime = (file) => {
  try {
    return statSync(file).mtimeMs;
  } catch {
    return 0;
  }
};

let created = 0;
for (const [out, { src, width }] of jobs) {
  const input = path.join(publicDir, src);
  const output = path.join(publicDir, out);
  if (!mtime(input)) throw new Error(`Immagine non trovata: frontend/public/${src}`);
  if (mtime(output) >= mtime(input)) continue;
  mkdirSync(path.dirname(output), { recursive: true });
  await sharp(input)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(output);
  created += 1;
}
// Toglie le versioni di immagini non più usate (es. foto sostituita), così non restano online.
let removed = 0;
const thumbRoot = path.join(publicDir, THUMB_DIR);
for (const entry of readdirSync(thumbRoot, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const file = path.join(entry.parentPath, entry.name);
  if (!jobs.has(path.relative(publicDir, file).split(path.sep).join("/"))) {
    rmSync(file);
    removed += 1;
  }
}
console.log(
  `Versioni ridotte: ${created} create, ${jobs.size - created} già aggiornate, ${removed} non più usate tolte.`,
);
