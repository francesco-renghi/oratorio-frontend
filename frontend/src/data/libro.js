import EXCERPT_PAGES from "./estrattoLibro.json";

// IL NOSTRO LIBRO
// Le sezioni vuote NON compaiono sul sito: appaiono da sole appena le compili.
// Le immagini vanno salvate in frontend/public/img/libro/ e indicate qui
// con il percorso "img/libro/nome-file.jpg".
//
//   email     casella dedicata al libro, mostrata in fondo alla presentazione
//   instagram pagina Instagram del libro
//   cover     copertina del libro (mostrata nella pagina e nel richiamo in homepage)
//   shareImage copia JPG della copertina per le anteprime sui social
//   storia    «La storia»: un elenco di paragrafi, ognuno tra virgolette e seguito da una virgola
//   progetto  «Il progetto»: come sopra
//   gallery   illustrazioni e mockup: { src: "img/libro/tavola-1.jpg", alt: "Descrizione dell’immagine" },

export const LIBRO = {
  title: "Il Giorno dopo Oggi",
  editorialColor: "#c8d5a9",
  author: "Francesco Falomi",
  tagline:
    "Pagine scritte durante mesi di attesa con cura e dettaglio. Un racconto di totale immersione in un villaggio che sembra lontano, ma che parla di noi. Un libro che nasce dalla nostra comunità, dedicato a chi promette ancora il «domani».",
  teaser:
    'Un racconto che nasce dalla nostra comunità dedicato a chi promette ancora il "domani". Il villaggio di Cobea aspetta soltanto di essere scoperto. Disponibile presso l’oratorio fino a esaurimento scorte.',
  email: "ilgiornodopooggi@gmail.com",
  instagram: "https://www.instagram.com/ilgiornodopooggi/",
  cover: "img/libro/copertina.webp",
  shareImage: "img/libro/copertina-condivisione.jpg",
  coverSize: { width: 1000, height: 1513 },
  coverShadowColor: "#39275B",
  coverPanels: {
    front: "img/libro/copertina-fronte.webp",
    spine: "img/libro/copertina-dorso.webp",
    back: "img/libro/copertina-retro.webp",
    frontFlap: "img/libro/copertina-aletta-anteriore.webp",
    backFlap: "img/libro/copertina-aletta-posteriore.webp",
  },
  excerpt: EXCERPT_PAGES,
  storia: [
    "Nel villaggio di Cobea, i Cobin vivono all’interno di campanule lilla immersi in una quiete ordinata ma distante. Ognuno custodisce la propria pianta, il proprio silenzio e il proprio piccolo spazio, dimenticando a poco a poco la fatica e la bellezza dell’incontro, fino a rendere quasi estranea persino la promessa del «domani».",
    "Accanto a loro veglia Vidron, l’anziano saggio dal fiore sbiadito, mentre il Grande Albero di Ginkgo resta il luogo dove i giovani gnomi provano ancora a stare insieme. Quando il piccolo e curioso Tomlip inizia a scoprire ciò che si muove oltre le abitudini del villaggio, l’equilibrio apparente della valle viene messo alla prova.",
    "Il Giorno dopo Oggi è un racconto che intreccia natura, memoria e comunità per chiedersi cosa significhi davvero tornare a fiorire insieme.",
  ],
  progetto: [
    'Questo libro nasce da un viaggio. Da tutto ciò che è accaduto intorno alla creazione dello spettacolo "Re Leone - Lei Vive in Noi", dopo la scomparsa di Virginia: i giorni vissuti uno accanto all’altro, e la scoperta di qualcosa di straordinario che cresceva piano, un giorno dopo l’altro.',
    "Tutto si raccoglie in due parole semplici, quelle con cui ci si saluta la sera, inconsapevoli: «a domani».",
    "Il Giorno dopo Oggi racconta proprio questo passaggio: il momento in cui l’io è diventato noi.",
  ],
  gallery: [],
};
