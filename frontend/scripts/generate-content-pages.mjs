import "./json-modules.mjs";
import { libroMeta, productionMeta, teatroMeta } from "../src/lib/page-meta.mjs";
import { writeStaticPage } from "./static-page.mjs";

// Caricati dopo json-modules.mjs, che permette a Node di leggere i JSON importati dai dati.
const { LIBRO } = await import("../src/data/libro.js");
const { PRODUCTIONS, TEATRO_TEASER } = await import("../src/data/teatro.js");

const productionImage = (production) => production.shareImage ?? production.image;

// Pagine statiche per /libro/, /teatro/ e /teatro/<slug>/, con lo stesso sistema degli eventi.
// Restituisce gli indirizzi creati, per la sitemap.
export function generateContentPages(docs) {
  const firstWithImage = PRODUCTIONS.find(productionImage);
  return [
    writeStaticPage(docs, {
      segments: ["libro"],
      hashPath: "/libro",
      ...libroMeta(LIBRO),
      image: LIBRO.shareImage ?? LIBRO.cover,
      imageAlt: `Copertina di ${LIBRO.title}`,
      linkText: "Apri la pagina del libro",
    }),
    writeStaticPage(docs, {
      segments: ["teatro"],
      hashPath: "/teatro",
      ...teatroMeta(TEATRO_TEASER),
      image: firstWithImage && productionImage(firstWithImage),
      imageAlt: firstWithImage && `Locandina di ${firstWithImage.title}`,
      linkText: "Apri la pagina del Teatro",
    }),
    ...PRODUCTIONS.map((production) =>
      writeStaticPage(docs, {
        segments: ["teatro", production.slug],
        hashPath: `/teatro/${production.slug}`,
        ...productionMeta(production, TEATRO_TEASER),
        image: productionImage(production),
        imageAlt: `Locandina di ${production.title}`,
        linkText: "Apri la pagina dello spettacolo",
      }),
    ),
  ];
}
