// Versioni ridotte di locandine e copertina, create da scripts/generate-thumbnails.mjs
// prima della build e di `npm start`, in frontend/public/img/mini/ (non va su git).
// Basta caricare l'originale e indicarlo nei dati: le versioni piccole arrivano da sole.

export const THUMB_DIR = "img/mini";

// Larghezze in pixel, pensate per schermi normali, retina (2x) e telefoni (3x):
//   poster  miniatura nell'agenda del calendario (44–56 px) e scheda evento (fino a 184 px)
//   cover   copertina del libro nel richiamo in homepage (alta 56 px, larga circa 37)
//   photo   foto delle schede attività (fino a metà schermo da computer, tutta la larghezza da telefono)
export const THUMB_WIDTHS = {
  poster: [112, 168, 368, 552],
  cover: [80, 120],
  photo: [480, 800, 1200, 1600],
};

// img/eventi/nome.webp → img/mini/eventi/nome-368.webp
export const thumbPath = (src, width) =>
  `${THUMB_DIR}/${src.replace(/^img\//, "").replace(/\.[^./]+$/, "")}-${width}.webp`;

// Attributi per <img>: src sulla versione più grande, srcSet con tutte le larghezze.
// `asset` arriva da lib/content.js, così gli indirizzi funzionano anche su GitHub Pages.
export const thumbImage = (src, kind, asset) => {
  const widths = THUMB_WIDTHS[kind];
  return {
    srcSet: widths.map((width) => `${asset(thumbPath(src, width))} ${width}w`).join(", "),
    src: asset(thumbPath(src, widths.at(-1))),
  };
};
