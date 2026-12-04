// TEATRO
// Ogni spettacolo o progetto è un blocco { ... } dentro PRODUCTIONS.
// Per aggiungerne uno nuovo: copia un blocco, cambia i valori e scegli uno "slug" unico.
// Scheda e pagina dedicata (indirizzo /#/teatro/<slug>) vengono create da sole.
// I campi vuoti NON compaiono sul sito: appaiono appena li compili.
// Le immagini vanno salvate in frontend/public/img/teatro/ e indicate qui
// con il percorso "img/teatro/nome-file.jpg".
//
//   slug      nome breve unico per l’indirizzo, senza spazi né accenti
//   title     titolo
//   titleAccent parte finale del titolo da mostrare in corsivo nell’intestazione
//   color     colore del contorno della scheda (codice colore, es. "#F39200")
//   editorialColor colore facoltativo per l’accento del titolo e le etichette
//   image     locandina: mostrata intera nella scheda e ingrandibile nella pagina
//   summary   due o tre righe tratte dalla sinossi, mostrate nella scheda e in cima alla pagina
//   email     casella dedicata allo spettacolo, oppure ""
//   instagram pagina Instagram dello spettacolo, oppure ""
//   link      collegamento esterno: { label: "Testo del pulsante", url: "https://..." } oppure null
//   performances gruppi di date dello stesso mese e luogo: { dates: ["2026-03-21"], venue: "Teatro", city: "Citta" }
//   sections  capitoli di testo: { eyebrow: "Etichetta", title: "Titolo", paragraphs: ["Primo paragrafo."] }
//             possono includere list: ["voce", ...] e stats: [{ value: "7", label: "Repliche" }].
//   groups    elenchi di persone: { title: "Cast", people: [{ name: "Nome Cognome", role: "Ruolo" }] }
//   gallery   foto: { src: "img/teatro/foto-1.jpg", alt: "Descrizione della foto" }
//             thumbnail è il percorso facoltativo di una miniatura; src si apre nel visualizzatore.
//             width e height indicano le dimensioni in pixel della miniatura (o di src, se usata nella griglia).
//             caption è la didascalia visiva; layout indica le celle occupate nella griglia a mosaico.
//   galleryVisible impostalo a false per conservare i dati senza mostrare la galleria
//   galleryTitle titolo facoltativo della galleria
//   galleryMosaic impostalo a true per usare la griglia fotografica della homepage
//   galleryAlbum collegamento all’album: { label: "Testo", url: "https://..." }
//   videos    video: { title: "Titolo del video", url: "https://..." }

export const TEATRO_INTRO = [
  "Il teatro dell’Oratorio PerDiQua nasce dall’impegno condiviso di chi mette a disposizione tempo, idee e competenze. In questa pagina raccogliamo gli spettacoli e i progetti che nascono intorno a essi.",
];

export const TEATRO_TEASER =
  "Il teatro dell’Oratorio nasce dall’impegno condiviso dei volontari. Qui raccogliamo gli spettacoli e i progetti che nascono intorno a essi.";

export const PRODUCTIONS = [
  {
    slug: "un-viaggio-perdiqua",
    title: "Un Viaggio PerDiQua",
    titleAccent: "PerDiQua",
    color: "#246C79",
    homePosterColor: "#B92425",
    image: "img/teatro/un-viaggio-perdiqua.webp",
    posterSize: { width: 1100, height: 1556 },
    summary:
      "Il viaggio di Dante attraverso Inferno, Purgatorio e Paradiso. I giovani volontari dell’Oratorio interpretano i personaggi, mentre i canti e i balli dei bambini fanno da filo conduttore musicale.",
    email: "",
    instagram: "",
    link: null,
    performances: [{ dates: ["2023-03-25"] }],
    sections: [
      {
        eyebrow: "In scena",
        title: "La trama",
        paragraphs: [
          "Lo spettacolo ripercorre il viaggio di Dante attraverso i tre regni dell’Oltretomba: Inferno, Purgatorio e Paradiso. La rappresentazione affronta l’universalità della natura umana, le sue debolezze, i vizi, i peccati e le virtù, attraverso il capolavoro dantesco.",
          "I giovani volontari dell’Oratorio hanno interpretato i personaggi dello spettacolo, mentre i bambini, attraverso canti e balli, hanno costituito il filo conduttore musicale della rappresentazione.",
        ],
      },
      {
        eyebrow: "Dietro le quinte",
        title: "La nascita del progetto",
        paragraphs: [
          "Il progetto è nato circa quattro mesi prima della rappresentazione, dalla volontà dei giovani volontari dell’Oratorio di realizzare uno spettacolo teatrale.",
          "La finalità non era esclusivamente artistica, ma soprattutto educativa e sociale:",
        ],
        list: [
          "Promuovere la condivisione e il senso di appartenenza.",
          "Rafforzare le relazioni interpersonali.",
          "Creare occasioni di crescita per bambini e ragazzi.",
          "Coinvolgere l’intera comunità di Cerbara.",
          "Valorizzare il contributo dei volontari attraverso la realizzazione di costumi, scenografie e materiali di scena.",
        ],
      },
      {
        eyebrow: "Cerbara",
        title: "Il coinvolgimento della comunità",
        paragraphs: [
          "Numerose attività economiche della frazione di Cerbara hanno contribuito alla realizzazione dello spettacolo.",
        ],
      },
    ],
    groups: [{ title: "Le persone", people: [] }],
    gallery: [],
    videos: [],
  },
  {
    slug: "re-leone",
    title: "Re Leone – Lei Vive in Noi",
    titleAccent: "Lei Vive in Noi",
    color: "#F39200",
    editorialColor: "#A45700",
    galleryTitle: "Lo spettacolo in immagini",
    galleryMosaic: true,
    galleryAlbum: {
      label: "Guarda tutte le foto",
      url: "https://photos.app.goo.gl/WWffJ2tWPj8mTJGQ6",
    },
    image: "img/teatro/re-leone.webp",
    posterSize: { width: 1100, height: 1556 },
    summary:
      "Liberamente ispirato al musical The Lion King di Broadway, racconta in due atti il viaggio di Simba. Un progetto nato per creare legami tra generazioni diverse e portato a compimento nel ricordo di Virginia.",
    email: "ilreleonecdc@gmail.com",
    instagram: "https://www.instagram.com/ilreleone.cdc/",
    link: {
      label: "Visita il sito dello spettacolo",
      url: "https://ilreleonecdc.it",
    },
    performances: [
      {
        dates: ["2025-04-05", "2025-04-06", "2025-04-26", "2025-04-27"],
        venue: "Teatro degli Illuminati",
        city: "Città di Castello",
      },
      {
        dates: ["2025-10-25", "2025-10-26"],
        venue: "Teatro degli Illuminati",
        city: "Città di Castello",
      },
      {
        dates: ["2026-03-21"],
        venue: "Teatro Lyrick",
        city: "Assisi",
      },
    ],
    sections: [
      {
        eyebrow: "Dietro le quinte",
        title: "La nascita del progetto",
        paragraphs: [
          "Il progetto nasce nei primi mesi del 2024 da un’idea di Francesco Falomi e Virginia Berliocchi, responsabili dell’Oratorio PerDiQua di Cerbara.",
          "Fin dall’origine, l’obiettivo era quello di costruire una rete sociale attorno alla realizzazione di uno spettacolo teatrale, coinvolgendo non soltanto i bambini e i ragazzi che frequentavano l’Oratorio, ma anche giovani, adulti e famiglie, creando legami tra generazioni diverse.",
          "La scomparsa improvvisa di Virginia, nel giugno 2024, a soli 31 anni, ha conferito al progetto un significato ancora più profondo. Portare a compimento il musical è diventato un modo per custodire la sua memoria e dare continuità a ciò in cui credeva: i giovani, l’Oratorio e la comunità.",
          "Da questo percorso nasce il significato del sottotitolo «Lei vive in noi».",
        ],
      },
      {
        eyebrow: "In scena",
        title: "La trama",
        paragraphs: [
          "Liberamente ispirato al musical The Lion King di Broadway, lo spettacolo, articolato in due atti, racconta il viaggio di Simba, giovane leone destinato a diventare re.",
          "In seguito alla morte del padre Mufasa e all’inganno dello zio Scar, Simba abbandona la propria terra. Durante il suo esilio, grazie all’amicizia di Timon e Pumbaa, intraprende un percorso di crescita e riscoperta di sé stesso. L’incontro con Nala e la guida spirituale di Rafiki lo conducono ad affrontare il proprio passato, riconoscere le proprie responsabilità e riconquistare il suo posto nel cerchio della vita.",
          "La storia affronta temi universali quali l’amicizia, la perdita, il coraggio, l’identità, la memoria e la rinascita. Temi che assumono un significato particolare alla luce della storia dell’Oratorio e del ricordo di Virginia.",
        ],
      },
      {
        eyebrow: "Chi ha partecipato",
        title: "Un progetto di comunità e volontariato",
        paragraphs: [
          "L’aspetto distintivo dello spettacolo è la sua dimensione collettiva. Non soltanto una compagnia teatrale, ma una comunità che si è ritrovata attorno a un progetto condiviso.",
          "Giovani attori, bambini, adolescenti, genitori, pensionati, artigiani e volontari hanno messo a disposizione il proprio tempo e le proprie competenze. Le maschere, i costumi e le scenografie sono stati realizzati artigianalmente dalla comunità stessa.",
          "Il ricavato delle rappresentazioni è stato destinato al sostegno delle attività dell’Oratorio PerDiQua.",
        ],
        stats: [
          { value: "130+", label: "Persone coinvolte" },
          { value: "60+", label: "Bambini e ragazzi" },
          { value: "40", label: "Collaboratori dietro le quinte" },
          { value: "14", label: "Giovani del cast principale" },
          { value: "7", label: "Rappresentazioni sold out" },
          { value: "1.000", label: "Spettatori al Teatro Lyrick" },
        ],
      },
      {
        eyebrow: "Lei Vive in Noi",
        title: "Il significato",
        paragraphs: [
          "Il valore dello spettacolo risiede nella capacità di trasformare un’esperienza dolorosa in un percorso collettivo di crescita, bellezza e rinascita.",
          "Il cerchio della vita, tema centrale della vicenda di Simba, diventa anche la metafora del percorso vissuto dalla comunità di Cerbara. Il ricordo di Virginia continua attraverso l’impegno concreto delle persone, le relazioni nate durante la preparazione dello spettacolo e la volontà di costruire qualcosa insieme.",
        ],
      },
    ],
    groups: [
      { title: "Cast", people: [] },
      { title: "Crediti", people: [] },
    ],
    gallery: [
      {
        src: "img/teatro/re-leone/galleria/26-ottobre-47.webp",
        thumbnail: "img/teatro/re-leone/galleria/26-ottobre-47-mini.webp",
        caption: "Il battesimo alla Rupe dei Re",
        layout: "sm:col-span-2",
        width: 720,
        height: 449,
        alt: "Gli animali della savana si radunano attorno alla rupe dove viene presentato il cucciolo di leone.",
      },
      {
        src: "img/teatro/re-leone/galleria/22-marzo-81.webp",
        thumbnail: "img/teatro/re-leone/galleria/22-marzo-81-mini.webp",
        caption: "Tra l’erba alta",
        layout: "md:row-span-2",
        width: 428,
        height: 720,
        alt: "Un interprete con una maschera da leone alza la mano accanto a un giovane in costume giallo.",
      },
      {
        src: "img/teatro/re-leone/galleria/22-marzo-67.webp",
        thumbnail: "img/teatro/re-leone/galleria/22-marzo-67-mini.webp",
        caption: "Gnu",
        width: 720,
        height: 480,
        alt: "Una giovane interprete in costume di perline manovra un grande uccello dal becco arancione.",
      },
      {
        src: "img/teatro/re-leone/galleria/22-marzo-174.webp",
        thumbnail: "img/teatro/re-leone/galleria/22-marzo-174-mini.webp",
        caption: "One by One",
        layout: "md:row-span-2",
        width: 480,
        height: 720,
        alt: "Un percussionista in costume verde suona un tamburo davanti al fondale blu.",
      },
      {
        src: "img/teatro/re-leone/galleria/22-marzo-8.webp",
        thumbnail: "img/teatro/re-leone/galleria/22-marzo-8-mini.webp",
        caption: "Scar & Zazu",
        width: 720,
        height: 538,
        alt: "Un leone dalla criniera appuntita si china verso il pupazzo di un uccello dal becco arancione.",
      },
      {
        src: "img/teatro/re-leone/galleria/22-marzo-107.webp",
        thumbnail: "img/teatro/re-leone/galleria/22-marzo-107-mini.webp",
        caption: "Mano nella mano",
        layout: "md:row-span-2",
        width: 542,
        height: 720,
        alt: "Due interpreti con maschere da leone si tengono per mano, inginocchiati sul palco.",
      },
      {
        src: "img/teatro/re-leone/galleria/26-ottobre-229.webp",
        thumbnail: "img/teatro/re-leone/galleria/26-ottobre-229-mini.webp",
        caption: "Rafiki",
        layout: "md:col-span-2",
        width: 720,
        height: 460,
        alt: "Rafiki, con il viso dipinto e un collare di perline, si china davanti alla sagoma di un albero.",
      },
      {
        src: "img/teatro/re-leone/galleria/22-marzo-82.webp",
        thumbnail: "img/teatro/re-leone/galleria/22-marzo-82-mini.webp",
        caption: "Il canto di Mufasa",
        width: 643,
        height: 720,
        alt: "Un interprete con una maschera da leone e un costume dorato canta tra i fili d’erba della scenografia.",
      },
      {
        src: "img/teatro/re-leone/galleria/22-marzo-79.webp",
        thumbnail: "img/teatro/re-leone/galleria/22-marzo-79-mini.webp",
        caption: "Guardando le iene",
        width: 720,
        height: 480,
        alt: "Una giovane interprete con un fiore dipinto sulla guancia si sporge da una roccia di scena.",
      },
      {
        src: "img/teatro/re-leone/galleria/26-ottobre-292.webp",
        thumbnail: "img/teatro/re-leone/galleria/26-ottobre-292-mini.webp",
        caption: "Le iene",
        width: 720,
        height: 543,
        alt: "In una scena in bianco e nero, tre iene in costume si chinano attorno a un personaggio a terra.",
      },
      {
        src: "img/teatro/re-leone/galleria/22-marzo-193.webp",
        thumbnail: "img/teatro/re-leone/galleria/22-marzo-193-mini.webp",
        caption: "Grazie Virgi",
        width: 720,
        height: 564,
        alt: "Tre persone mostrano sul palco lo striscione azzurro «Grazie Virgi» dell’A.I.P.D. Perugia.",
      },
    ],
    videos: [],
  },
];
