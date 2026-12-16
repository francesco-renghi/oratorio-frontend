// auto=format fa scegliere a Unsplash il formato più leggero supportato dal browser (AVIF o WebP).
const u = (id) =>
  `https://images.unsplash.com/${id}?crop=entropy&cs=srgb&auto=format&q=80&w=1400`;

// Versioni ridotte della stessa foto: il browser scarica quella adatta allo spazio occupato.
export const unsplashSrcSet = (url, widths = [480, 800, 1200, 1600]) =>
  widths.map((w) => `${url.replace(/([?&]w=)\d+/, `$1${w}`)} ${w}w`).join(", ");

export const IMG = {
  hero: u("photo-1533222481259-ce20eda1e20b"),
  // unsplash.com/photos/KO1dRQByijA
  homework: u("photo-1727553957829-e429a578f848"),
  kids: u("photo-1609422644211-a85c36ee36a7"),
};

export const CAMPINO_NAME = "CampinoPDQ";
export const CAMPINO_STATUS = "In progetto";

export const ACTIVITIES = [
  {
    key: "doposcuola",
    title: "Doposcuola",
    tag: "Infanzia, Primaria e Medie",
    text: "Compiti insieme e svago, con calma e un sorriso.",
    img: IMG.homework,
    alt: "Due bambini seduti al banco scrivono e disegnano sui loro quaderni.",
    color: "#009FE3",
    span: "md:col-span-7 md:row-span-2",
  },
  {
    key: "estate",
    title: "Grest",
    tag: "3–14 anni · giugno/luglio/agosto",
    text: "Settimane di giochi, gite e tantissimi laboratori. Il cuore dell’estate a Cerbara.",
    // Foto caricata nel sito (sotto frontend/public): le versioni ridotte si creano durante la build.
    img: "img/attivita/grest.jpg",
    alt: "Selfie di gruppo al Grest: bambini, ragazzi e animatori sorridenti sotto il portico.",
    color: "#D60B52",
    span: "md:col-span-5",
  },
  {
    key: "sport",
    title: "Sport & Tornei",
    tag: `${CAMPINO_NAME} · ${CAMPINO_STATUS}`,
    text: "Il futuro campo multisport sarà uno spazio per il calcetto, la pallavolo, la pallacanestro e i giochi di squadra.",
    img: IMG.kids,
    color: "#F39200",
    span: "md:col-span-5",
  },
  {
    key: "laboratori",
    title: "Laboratori creativi",
    tag: "Teatro · musica · arte",
    text: "Attività e progetti culturali per tutte le età.",
    // Copia senza dati di scatto e modifica: l'originale è in frontend/originali/.
    img: "img/attivita/laboratori-arte.jpg",
    alt: "Bambini seduti in un’aula mostrano i loro disegni di alberi dorati, con un’adulta sorridente alle spalle.",
    color: "#F39200",
    span: "md:col-span-4",
  },
  {
    key: "giovani",
    title: "Spazio Giovani",
    tag: "Adolescenti",
    text: "Un luogo dove stare, parlare, crescere e diventare animatori.",
    img: "img/attivita/giovani.jpg",
    alt: "Un gruppo di ragazze e ragazzi in posa in una sala addobbata con l’albero di Natale.",
    color: "#D60B52",
    span: "md:col-span-4",
  },
  {
    key: "famiglie",
    title: "Feste di comunità",
    tag: "Per tutte le età",
    text: "Il paese si ritrova PerDiQua!",
    // Copia da 2400 px: l'originale da 6000 px resta in frontend/originali/ (fuori da git e dal sito).
    img: "img/attivita/feste-comunita.jpg",
    alt: "Un grande gruppo in costumi tradizionali e foulard arancioni festeggia all’aperto sotto uno stendardo.",
    color: "#009FE3",
    span: "md:col-span-4",
  },
];

// GALLERIA DELLA HOMEPAGE
//   src       foto salvata in frontend/public: le versioni ridotte si creano durante la build
//   caption   breve didascalia mostrata sulla foto
//   alt       descrizione completa per chi usa il lettore di schermo
//   cls       spazio occupato nella griglia da computer (es. "md:col-span-2")
//   position  parte della foto da tenere al centro quando viene ritagliata (facoltativo)
// Le copie qui sono senza dati di scatto e posizione GPS; la scena del Re Leone e la festa in costume
// sono ridotte a 2400 px, e dalla gita del Grest è stata tolta la scritta del telefono.
// Gli originali restano in frontend/originali/galleria/ (fuori da git e dal sito).
export const GALLERY = [
  {
    src: "img/galleria/libro-presentazione.jpg",
    caption: "Il Giorno dopo Oggi",
    alt: "Copie del libro «Il Giorno dopo Oggi» di Francesco Falomi esposte su un tavolo con fiori, pigne e segnalibri dipinti.",
    cls: "md:col-span-2 md:row-span-2",
  },
  {
    src: "img/galleria/re-leone-scena.jpg",
    caption: "In scena: Re Leone – Lei Vive in Noi",
    alt: "Una scena di «Re Leone – Lei Vive in Noi»: un attore con la maschera da leone e un’attrice in costume, davanti a grandi ventagli colorati.",
    cls: "",
  },
  {
    src: "img/galleria/grest-gita.jpg",
    caption: "Grest in gita alla cascata delle Marmore",
    alt: "Bambini, ragazzi e animatori del Grest in posa sul sentiero, con una grande cascata tra il verde alle spalle.",
    cls: "",
  },
  {
    src: "img/galleria/festa-cappelletti.jpg",
    caption: "Cappelletto D'Oro, I Edizione",
    alt: "Due signore con grembiule giallo e cuffia cuociono i cappelletti su un fornello da campo sotto il tendone della festa, davanti al pubblico.",
    cls: "",
    position: "50% 30%",
  },
  {
    src: "img/galleria/festa-costumi.jpg",
    caption: "Cerbierfest 2026",
    alt: "Sette ragazze e ragazzi in costume tradizionale bavarese alla Cerbierfest 2026, con fazzoletti colorati al collo, sorridono in piazza sotto un grande albero.",
    cls: "",
  },
  {
    src: "img/galleria/classe-leone.jpg",
    caption: "In classe con gli artisti",
    alt: "Bambini di una classe in posa attorno a un ragazzo che tiene un leone colorato in cornice.",
    cls: "",
  },
  {
    src: "img/galleria/re-leone-cast.jpg",
    caption: "Il cast del Re Leone",
    alt: "Il cast di «Re Leone – Lei Vive in Noi» in costume e trucco di scena, insieme ai volontari, sul palco di un teatro a fine spettacolo.",
    cls: "md:col-span-2",
    position: "50% 60%",
  },
  {
    src: "img/galleria/re-leone-presentazione.jpg",
    caption: "Conferenza stampa",
    alt: "Ragazzi e adulti con le felpe dello spettacolo dietro un tavolo con la scritta «Re Leone», fiori e locandine.",
    cls: "",
  },
];

// DATI DELL’ASSOCIAZIONE
export const ORG = {
  cf: "90029390540",
  iban: "IT42 K034 4021 6000 0000 8165 400",
  phone: "+39 333 237 8994",
  phoneHref: "tel:+393332378994",
  address: "Via Maria Mattia Pierini 5, Cerbara · 06012 Città di Castello (PG)",
  mapsUrl: "https://maps.app.goo.gl/XGEV78pYy32RMj9Z6",
  runts_n_iscrizione: "8053",
  runts_n_repertorio: "43841",
};

// PAGINE SOCIAL DELL’ORATORIO
export const SOCIAL = [
  {
    key: "facebook",
    label: "Facebook",
    url: "https://www.facebook.com/oratorioperdiqua/",
  },
  {
    key: "instagram",
    label: "Instagram",
    url: "https://www.instagram.com/oratorioperdiqua_odv/",
  },
  {
    key: "youtube",
    label: "YouTube",
    url: "https://www.youtube.com/@oratorioperdiqua2537",
  },
];

// PARROCCHIA DI CERBARA
//   text   breve testo di presentazione
//   links  collegamenti (sito, pagina social, orari): { label: "Sito della Parrocchia", url: "https://..." }
export const PARISH = {
  text: "L’Oratorio PerDiQua cresce accanto alla Parrocchia di Cerbara e ne condivide la vita di comunità.",
  links: [],
};

// Percorso di un file salvato in frontend/public (es. "img/libro/copertina.jpg").
export const asset = (path) =>
  path ? `${process.env.PUBLIC_URL}/${path}` : "";

// RECAPITI
export const CONTACT = {
  email: "oratorioperdiqua@gmail.com",
};

export const scrollToId = (id, { immediate = false } = {}) => {
  const el = document.getElementById(id);
  if (!el) return;
  let top = 0;
  if (id !== "top") {
    const navbar = document.getElementById("site-navbar");
    const navbarBottom = navbar?.getBoundingClientRect().bottom ?? 0;
    top = window.scrollY + el.getBoundingClientRect().top - navbarBottom;
    // Su telefono la foto di «Chi siamo» può spingere il titolo fuori dallo schermo.
    const heading = el.querySelector("h1, h2")?.getBoundingClientRect();
    if (heading && window.scrollY + heading.bottom - top > window.innerHeight) {
      top = window.scrollY + heading.top - navbarBottom - 64;
    }
  }

  const skipAnimation =
    immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (window.__lenis)
    window.__lenis.scrollTo(top, { immediate: skipAnimation });
  else window.scrollTo({ top, behavior: skipAnimation ? "instant" : "smooth" });
};
