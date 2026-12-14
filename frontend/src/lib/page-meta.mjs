// Titoli e descrizioni di Libro e Teatro, condivisi dal sito e dalle pagine
// statiche generate in docs/ (scripts/generate-content-pages.mjs).

export const libroMeta = (libro) => ({
  title: `Il Nostro Libro: ${libro.title}`,
  description: `«${libro.title}» di ${libro.author}. Un libro che nasce dalla nostra comunità, dedicato a chi promette ancora il «domani».`,
});

export const teatroMeta = (teaser) => ({ title: "Teatro", description: teaser });

export const productionMeta = (production, teaser) => ({
  title: production.title,
  description: production.summary ?? teaser,
});
