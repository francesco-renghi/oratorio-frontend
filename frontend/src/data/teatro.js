const reLeonePhoto = (file, alt, crop) => ({
  src: `img/teatro/re-leone/palco-e-quinte/${file}.webp`,
  alt,
  crop,
});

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
//   secondaryColor colore facoltativo per i titoli dei gruppi fotografici
//   image     locandina: mostrata intera nella scheda e ingrandibile nella pagina
//   shareImage facoltativo, copia JPG della locandina per le anteprime sui social
//             (pagina dello spettacolo; quella del primo spettacolo vale anche per /teatro/)
//   summary   due o tre righe tratte dalla sinossi, mostrate nella scheda e in cima alla pagina
//   email     casella dedicata allo spettacolo, oppure ""
//   instagram pagina Instagram dello spettacolo, oppure ""
//   link      collegamento esterno: { label: "Testo del pulsante", url: "https://..." } oppure null
//   performances gruppi di date dello stesso mese e luogo: { dates: ["2026-03-21"], venue: "Teatro", city: "Citta" }
//   sections  capitoli di testo: { title: "Titolo", paragraphs: ["Primo paragrafo."] }
//             possono includere list: ["voce", ...] e stats: [{ value: "7", label: "Repliche" }].
//   groups    elenchi di persone: { title: "Cast", people: [{ name: "Nome Cognome", role: "Ruolo" }] }
//   gallery   foto: { src: "img/teatro/foto-1.jpg", alt: "Descrizione della foto" }
//             thumbnail è il percorso facoltativo di una miniatura; src si apre nel visualizzatore.
//             width e height indicano le dimensioni in pixel della miniatura (o di src, se usata nella griglia).
//             layout indica le celle occupate nella griglia a mosaico.
//   galleryVisible impostalo a false per conservare i dati senza mostrare la galleria
//   galleryTitle titolo facoltativo della galleria
//   galleryMosaic impostalo a true per usare la griglia fotografica della homepage
//   galleryFullscreen abilita il visualizzatore a schermo intero
//   galleryRowBreaks indici delle foto che aprono una nuova riga a larghezze proporzionali
//   galleryColor colore facoltativo per l’accento del titolo e dell’etichetta della galleria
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
    galleryTitle: "Lo spettacolo in immagini",
    galleryTitleAccent: "in immagini",
    galleryMosaic: true,
    galleryRowBreaks: [2, 5, 7, 10, 12, 14, 16, 19, 21],
    galleryFullscreen: true,
    galleryColor: "#71BEC8",
    color: "#246C79",
    homePosterColor: "#B92425",
    image: "img/teatro/un-viaggio-perdiqua.webp",
    shareImage: "img/teatro/un-viaggio-perdiqua-condivisione.jpg",
    posterSize: { width: 1100, height: 1556 },
    summary:
      "Il viaggio di Dante attraverso Inferno, Purgatorio e Paradiso. I giovani volontari dell’Oratorio interpretano i personaggi, mentre i canti e i balli dei bambini fanno da filo conduttore musicale.",
    email: "",
    instagram: "",
    link: null,
    performances: [{ dates: ["2023-03-25"] }],
    sections: [
      {
        title: "La trama",
        paragraphs: [
          "Lo spettacolo ripercorre il viaggio di Dante attraverso i tre regni dell’Oltretomba: Inferno, Purgatorio e Paradiso. La rappresentazione affronta l’universalità della natura umana, le sue debolezze, i vizi, i peccati e le virtù, attraverso il capolavoro dantesco.",
          "I giovani volontari dell’Oratorio hanno interpretato i personaggi dello spettacolo, mentre i bambini, attraverso canti e balli, hanno costituito il filo conduttore musicale della rappresentazione.",
        ],
      },
      {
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
        title: "Il coinvolgimento della comunità",
        paragraphs: [
          "Numerose attività economiche della frazione di Cerbara hanno contribuito alla realizzazione dello spettacolo.",
        ],
      },
    ],
    groups: [{ title: "Le persone", people: [] }],
    gallery: [
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0131.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0131-mini.webp",
        width: 840,
        height: 560,
        alt: "Bambini e ragazzi in maglietta bianca con i personaggi dello spettacolo, schierati davanti al sipario rosso.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0064.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0064-mini.webp",
        width: 840,
        height: 560,
        alt: "Dante, in mantello rosso e corona d’alloro, si rivolge a tre interpreti in costumi da animali davanti al fondale della selva.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0138.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0138-mini.webp",
        width: 500,
        height: 840,
        alt: "Un giovane in abito scuro legge da un leggio coperto di stoffa rossa e decorato con rami verdi.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0096.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0096-mini.webp",
        width: 840,
        height: 784,
        alt: "Dante, inginocchiato con le mani alzate, guarda un personaggio in tunica bianca con corona dorata.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0707.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0707-mini.webp",
        width: 587,
        height: 840,
        alt: "Dante, di profilo con il mantello rosso e la corona d’alloro, tiene un libro davanti al sipario.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0164.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0164-mini.webp",
        width: 840,
        height: 560,
        alt: "Fiamme di carta circondano la porta di scena, accanto al cartello «Lasciate ogne speranza voi ch’intrate».",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0227.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0227-mini.webp",
        width: 840,
        height: 560,
        alt: "Bambini e ragazzi alzano le braccia insieme davanti alla vela di scena, illuminati di rosso.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0193.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0193-mini.webp",
        width: 561,
        height: 840,
        alt: "Un personaggio con lunghi capelli bianchi impugna un remo tra le fiamme di carta, sotto la luce rossa.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0313.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0313-mini.webp",
        width: 840,
        height: 619,
        alt: "Un’interprete in abito chiaro con collare dorato e diadema a forma di serpente recita davanti alle rocce di scena.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0265.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0265-mini.webp",
        width: 560,
        height: 840,
        alt: "Due interpreti in abiti d’epoca si prendono per mano tra la foschia e le luci rosse di scena.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0332.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0332-mini.webp",
        width: 840,
        height: 708,
        alt: "Due interpreti in tunica sono in piedi tra le rocce di scena, davanti a un fondale con bagliori di lava.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0405.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0405-mini.webp",
        width: 840,
        height: 560,
        alt: "Bambini e ragazzi cantano davanti al sipario rosso, con le magliette illustrate dello spettacolo.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0421.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0421-mini.webp",
        width: 840,
        height: 646,
        alt: "Dante si inginocchia accanto a un ulivo di scena fra due personaggi in veste chiara, uno dei quali regge un bastone.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0454.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0454-mini.webp",
        width: 840,
        height: 560,
        alt: "I bambini avanzano sul palco sollevando un piede, con Dante e altri due personaggi in costume alle loro spalle.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0489.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0489-mini.webp",
        width: 840,
        height: 560,
        alt: "Accanto all’ulivo, Dante si volta verso un personaggio che avanza curvo sotto un masso di scena.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0545.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0545-mini.webp",
        width: 840,
        height: 692,
        alt: "Tra fiori colorati e rocce azzurre, un’interprete in bianco tende una conchiglia verso Dante inginocchiato.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0501.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0501-mini.webp",
        width: 583,
        height: 840,
        alt: "Una figura in veste bianca regge un bastone ornato di fiori dall’alto delle rocce mentre Dante passa in primo piano.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0621.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0621-mini.webp",
        width: 840,
        height: 692,
        alt: "Una figura con il mantello verde avvicina un piccolo fiore azzurro alla spalla di Dante, accanto a una scala decorata.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0674.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0674-mini.webp",
        width: 664,
        height: 840,
        alt: "Un interprete con un bastone dorato guarda una figura in mantello viola sulle rocce azzurre, tra fiori e ghirlande.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0579.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0579-mini.webp",
        width: 840,
        height: 560,
        alt: "Due interpreti in abito rosso e bianco uniscono le mani sopra la testa di una figura con corona d’alloro, fra i fiori di scena.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0622.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0622-mini.webp",
        width: 840,
        height: 560,
        alt: "Dante guarda tre figure in costume in cima alla scenografia azzurra, sotto ghirlande di fiori.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0701.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0701-mini.webp",
        width: 840,
        height: 560,
        alt: "Il coro dei bambini e dei ragazzi canta in fila davanti al sipario rosso, ai microfoni sul bordo del palco.",
      },
      {
        src: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0559.webp",
        thumbnail: "img/teatro/un-viaggio-perdiqua/galleria/dsc-0559-mini.webp",
        width: 840,
        height: 520,
        alt: "Vista dalla platea di bambini e ragazzi che alzano le braccia nella scenografia con ghirlande, fiori e rocce azzurre.",
      },
    ],
    videos: [
      {
        title: "Spettacolo integrale di Un Viaggio PerDiQua",
        url: "https://www.youtube.com/watch?v=CmfkoMeTg2U",
      },
    ],
  },
  {
    slug: "re-leone",
    title: "Re Leone – Lei Vive in Noi",
    titleAccent: "Lei Vive in Noi",
    color: "#F39200",
    editorialColor: "var(--site-text-orange)",
    secondaryColor: "#d0181f",
    galleryTitle: "Lo spettacolo in immagini",
    galleryTitleAccent: "in immagini",
    galleryMosaic: true,
    galleryFullscreen: true,
    galleryAlbum: {
      label: "Guarda tutte le foto",
      url: "https://photos.app.goo.gl/WWffJ2tWPj8mTJGQ6",
    },
    image: "img/teatro/re-leone.webp",
    shareImage: "img/teatro/re-leone-condivisione.jpg",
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
        title: "La nascita del progetto",
        paragraphs: [
          "Il progetto nasce nei primi mesi del 2024 da un’idea di Francesco Falomi e Virginia Berliocchi, responsabili dell’Oratorio PerDiQua di Cerbara.",
          "Fin dall’origine, l’obiettivo era quello di costruire una rete sociale attorno alla realizzazione di uno spettacolo teatrale, coinvolgendo non soltanto i bambini e i ragazzi che frequentavano l’Oratorio, ma anche giovani, adulti e famiglie, creando legami tra generazioni diverse.",
          "La scomparsa improvvisa di Virginia, nel giugno 2024, a soli 31 anni, ha conferito al progetto un significato ancora più profondo. Portare a compimento il musical è diventato un modo per custodire la sua memoria e dare continuità a ciò in cui credeva: i giovani, l’Oratorio e la comunità.",
          "Da questo percorso nasce il significato del sottotitolo «Lei vive in noi».",
        ],
      },
      {
        title: "La trama",
        paragraphs: [
          "Liberamente ispirato al musical The Lion King di Broadway, lo spettacolo, articolato in due atti, racconta il viaggio di Simba, giovane leone destinato a diventare re.",
          "In seguito alla morte del padre Mufasa e all’inganno dello zio Scar, Simba abbandona la propria terra. Durante il suo esilio, grazie all’amicizia di Timon e Pumbaa, intraprende un percorso di crescita e riscoperta di sé stesso. L’incontro con Nala e la guida spirituale di Rafiki lo conducono ad affrontare il proprio passato, riconoscere le proprie responsabilità e riconquistare il suo posto nel cerchio della vita.",
          "La storia affronta temi universali quali l’amicizia, la perdita, il coraggio, l’identità, la memoria e la rinascita. Temi che assumono un significato particolare alla luce della storia dell’Oratorio e del ricordo di Virginia.",
        ],
      },
      {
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
          { value: "3100+", label: "Spettatori totali" },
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
    // scale regola lo zoom di tutte le foto nella card. 1 = nessuno zoom aggiuntivo.
    // zoomOrigin fissa il punto dello zoom. "center top" tiene fermo il bordo superiore.
    photoGroups: [
      {
        title: "Sul palco",
        cards: [
          {
            title: "Banzai",
            shadowColor: "#7651A1",
            scale: 1,
            zoomOrigin: "center",
            photos: [
              reLeonePhoto(
                "banzai",
                "Banzai si china sulle zampe di scena, con la maschera da iena e la criniera bruna.",
                "50% 45%",
              ),
            ],
          },
          {
            title: "Ed",
            shadowColor: "#505050",
            scale: 1,
            zoomOrigin: "center",
            photos: [
              reLeonePhoto(
                "ed",
                "Ed si china accanto alla maschera da iena dagli occhi spalancati, in uno scatto in bianco e nero.",
                "50% 56%",
              ),
            ],
          },
          {
            title: "Mufasa",
            shadowColor: "#82602E",
            scale: 1,
            zoomOrigin: "center",
            photos: [
              reLeonePhoto(
                "mufassa",
                "Mufasa canta con un pugno alzato, tra l’erba di scena, sotto la maschera dalla criniera dorata.",
                "55% 50%",
              ),
            ],
          },
          {
            title: "Nala",
            shadowColor: "#836047",
            scale: 1,
            zoomOrigin: "center",
            photos: [
              reLeonePhoto(
                "nala",
                "Nala in piedi sul palco con la maschera da leonessa e il corpetto di perline e conchiglie.",
                "50% 62%",
              ),
            ],
          },
          {
            title: "Nala giovane",
            shadowColor: "#9B261E",
            scale: 1.25,
            zoomOrigin: "center",
            photos: [
              reLeonePhoto(
                "nala-giovane",
                "Nala giovane di profilo, con un fiore dipinto sulla guancia e un corpetto di perline, tiene le redini dello struzzo di scena.",
                "35% 50%",
              ),
            ],
          },
          {
            title: "Pumbaa",
            shadowColor: "#196F62",
            scale: 1,
            zoomOrigin: "center",
            photos: [
              reLeonePhoto(
                "pumbaa",
                "Pumbaa avanza sul palco con il grande muso da facocero e le zanne chiare, sotto la luce verde.",
                "50% 17%",
              ),
            ],
          },
          {
            title: "Rafiki",
            shadowColor: "#1345C6",
            scale: 1,
            zoomOrigin: "center",
            photos: [
              reLeonePhoto(
                "rafiki",
                "Rafiki si china sul palco illuminato di blu, con il viso dipinto e un collare di perline colorate.",
                "60% 50%",
              ),
            ],
          },
          {
            title: "Sarabi",
            shadowColor: "#395DB0",
            scale: 1,
            zoomOrigin: "center",
            photos: [
              reLeonePhoto(
                "sarabi-1",
                "Sarabi è inginocchiata sul palco, con la maschera da leonessa e il costume ricamato, davanti al fondale blu.",
                "50% 60%",
              ),
              reLeonePhoto(
                "sarabi-2",
                "Sarabi sorride sotto una luce arancione, con il costume ricamato e il collare dorato.",
                "50% 0%",
              ),
            ],
          },
          {
            title: "Scar",
            shadowColor: "#A24E1C",
            scale: 1,
            zoomOrigin: "center",
            photos: [
              reLeonePhoto(
                "scar",
                "Scar indossa una maschera da leone con la criniera appuntita, tra luci rosse e blu.",
                "50% 0%",
              ),
            ],
          },
          {
            title: "Shenzi",
            shadowColor: "#273E97",
            scale: 1,
            zoomOrigin: "center",
            photos: [
              reLeonePhoto(
                "shenzi",
                "Shenzi avanza curva con la maschera da iena di profilo, tra le grandi ossa della scenografia.",
                "70% 50%",
              ),
            ],
          },
          {
            title: "Simba",
            shadowColor: "#154FCD",
            scale: 1.15,
            zoomOrigin: "top",
            photos: [
              reLeonePhoto(
                "simba",
                "Simba è inginocchiato sul palco con la maschera da leone dalla criniera chiara, davanti al fondale blu.",
                "50% 50%",
              ),
            ],
          },
          {
            title: "Simba giovane",
            shadowColor: "#89503B",
            scale: 1,
            zoomOrigin: "center",
            photos: [
              reLeonePhoto(
                "simba-piccolo",
                "Simba da cucciolo, di profilo, incrocia le braccia sul corpetto di perline.",
                "50% 28%",
              ),
            ],
          },
          {
            title: "Timon",
            shadowColor: "#097568",
            scale: 1.25,
            zoomOrigin: "center",
            photos: [
              reLeonePhoto(
                "timon",
                "Il pupazzo arancione di Timon è in primo piano, animato da una figura in costume verde.",
                "50% 60%",
              ),
            ],
          },
          {
            title: "Zazu",
            shadowColor: "#A33818",
            scale: 1.45,
            zoomOrigin: "top",
            photos: [
              reLeonePhoto(
                "zazu",
                "Il pupazzo di Zazu spalanca il becco e apre un’ala rossa e gialla, accanto a una figura in costume blu.",
                "50% 65%",
              ),
            ],
          },
          {
            title: "Ensemble",
            shadowColor: "#92472C",
            scale: 1,
            zoomOrigin: "center",
            width: "two-columns",
            ratio: "12 / 7",
            photos: [
              reLeonePhoto(
                "ensemble-1",
                "L’ensemble attraversa il palco con le grandi maschere degli gnu, attorno a Simba cucciolo.",
              ),
              reLeonePhoto(
                "ensemble-2",
                "L’ensemble si muove in gruppo nei costumi da iena, davanti al fondale rosso.",
                "50% 75%",
              ),
              reLeonePhoto(
                "ensemble-3",
                "L’ensemble danza con gonne di corda e zolle d’erba di scena sollevate sopra la testa.",
                "50% 65%",
              ),
              reLeonePhoto(
                "ensemble-4",
                "L’ensemble danza in fila con le maschere da leonessa e i mantelli dorati.",
                "100% 50%",
              ),
              reLeonePhoto(
                "ensemble-5",
                "Un interprete con una maschera da leone apre le braccia, circondato dall’ensemble in costumi colorati.",
              ),
              reLeonePhoto(
                "ensemble-6",
                "Due interpreti si tengono per mano al centro del palco, tra ventagli colorati e un fondale blu.",
              ),
              reLeonePhoto(
                "ensemble-7",
                "L’ensemble in costume da iena solleva bastoni attorno a una roccia di scena, davanti al fondale rosso.",
              ),
            ],
          },
          {
            title: "One by One",
            shadowColor: "#861C32",
            scale: 1,
            zoomOrigin: "center",
            width: "full",
            ratio: "1440 / 380",
            panOnMobile: true,
            photos: [
              reLeonePhoto(
                "onexone",
                "Il gruppo canta davanti al sipario, con tuniche colorate e microfoni sul palco.",
              ),
            ],
          },
        ],
      },
      {
        title: "Dietro le quinte",
        cards: [
          {
            title: "Staff",
            shadowColor: "#785329",
            scale: 1,
            zoomOrigin: "center",
            width: "half",
            ratio: "1440 / 962",
            photos: [
              reLeonePhoto(
                "dietro-quinte",
                "Lo staff con le magliette dell’Oratorio e i pass posa dietro le quinte insieme a Rafiki e Zazu in costume.",
              ),
              reLeonePhoto(
                "staff-2",
                "Le volontarie dello staff allargano le braccia sul palco, davanti al cast in costume.",
              ),
              reLeonePhoto(
                "staff-3",
                "Lo staff canta con le braccia alzate, con le maschere dello spettacolo sullo sfondo.",
              ),
              reLeonePhoto(
                "staff-4",
                "Foto in bianco e nero di due membri dello staff schiena contro schiena tra le ossa di scena.",
              ),
              reLeonePhoto(
                "staff-5",
                "Tre volontarie dello staff sorridono insieme dietro le quinte.",
              ),
              reLeonePhoto(
                "staff-6",
                "Lo staff con magliette nere e pass rossi apre le braccia sul palco, davanti al cast in costume.",
              ),
            ],
          },
          {
            title: "Service",
            shadowColor: "#A7170B",
            scale: 1,
            zoomOrigin: "center",
            width: "half",
            ratio: "3 / 2",
            photos: [
              reLeonePhoto(
                "service-1",
                "Un tecnico del service lavora al mixer, accanto al copione illuminato.",
              ),
              reLeonePhoto(
                "service-2",
                "Un tecnico del service segue lo spettacolo con la cuffia intercom, in uno scatto in bianco e nero.",
              ),
            ],
          },
        ],
      },
    ],
    gallery: [
      {
        src: "img/teatro/re-leone/galleria/26-ottobre-47.webp",
        thumbnail: "img/teatro/re-leone/galleria/26-ottobre-47-mini.webp",
        layout: "sm:col-span-2",
        width: 720,
        height: 449,
        alt: "Gli animali della savana si radunano attorno alla rupe dove viene presentato il cucciolo di leone.",
      },
      {
        src: "img/teatro/re-leone/galleria/22-marzo-81.webp",
        thumbnail: "img/teatro/re-leone/galleria/22-marzo-81-mini.webp",
        layout: "md:row-span-2",
        width: 428,
        height: 720,
        alt: "Un interprete con una maschera da leone alza la mano accanto a un giovane in costume giallo.",
      },
      {
        src: "img/teatro/re-leone/galleria/22-marzo-67.webp",
        thumbnail: "img/teatro/re-leone/galleria/22-marzo-67-mini.webp",
        width: 720,
        height: 480,
        alt: "Una giovane interprete in costume di perline manovra un grande uccello dal becco arancione.",
      },
      {
        src: "img/teatro/re-leone/galleria/22-marzo-174.webp",
        thumbnail: "img/teatro/re-leone/galleria/22-marzo-174-mini.webp",
        layout: "md:row-span-2",
        width: 480,
        height: 720,
        alt: "Un percussionista in costume verde suona un tamburo davanti al fondale blu.",
      },
      {
        src: "img/teatro/re-leone/galleria/22-marzo-8.webp",
        thumbnail: "img/teatro/re-leone/galleria/22-marzo-8-mini.webp",
        width: 720,
        height: 538,
        alt: "Un leone dalla criniera appuntita si china verso il pupazzo di un uccello dal becco arancione.",
      },
      {
        src: "img/teatro/re-leone/galleria/22-marzo-107.webp",
        thumbnail: "img/teatro/re-leone/galleria/22-marzo-107-mini.webp",
        layout: "md:row-span-2",
        width: 542,
        height: 720,
        alt: "Due interpreti con maschere da leone si tengono per mano, inginocchiati sul palco.",
      },
      {
        src: "img/teatro/re-leone/galleria/26-ottobre-229.webp",
        thumbnail: "img/teatro/re-leone/galleria/26-ottobre-229-mini.webp",
        layout: "md:col-span-2",
        width: 720,
        height: 460,
        alt: "Rafiki, con il viso dipinto e un collare di perline, si china davanti alla sagoma di un albero.",
      },
      {
        src: "img/teatro/re-leone/galleria/22-marzo-82.webp",
        thumbnail: "img/teatro/re-leone/galleria/22-marzo-82-mini.webp",
        width: 643,
        height: 720,
        alt: "Un interprete con una maschera da leone e un costume dorato canta tra i fili d’erba della scenografia.",
      },
      {
        src: "img/teatro/re-leone/galleria/22-marzo-79.webp",
        thumbnail: "img/teatro/re-leone/galleria/22-marzo-79-mini.webp",
        width: 720,
        height: 480,
        alt: "Una giovane interprete con un fiore dipinto sulla guancia si sporge da una roccia di scena.",
      },
      {
        src: "img/teatro/re-leone/galleria/26-ottobre-292.webp",
        thumbnail: "img/teatro/re-leone/galleria/26-ottobre-292-mini.webp",
        width: 720,
        height: 543,
        alt: "In una scena in bianco e nero, tre iene in costume si chinano attorno a un personaggio a terra.",
      },
      {
        src: "img/teatro/re-leone/galleria/22-marzo-193.webp",
        thumbnail: "img/teatro/re-leone/galleria/22-marzo-193-mini.webp",
        width: 720,
        height: 564,
        alt: "Tre persone mostrano sul palco lo striscione azzurro «Grazie Virgi» dell’A.I.P.D. Perugia.",
      },
    ],
    videos: [
      {
        title: "Trailer di Re Leone – Lei Vive in Noi",
        url: "https://www.youtube.com/watch?v=bxLiwCvwp34",
      },
    ],
  },
];
