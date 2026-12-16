// CALENDARIO EVENTI
// Per aggiungere, modificare o togliere un evento basta cambiare questo elenco.
// Ogni evento è un blocco tra parentesi graffe { ... } seguito da una virgola.
//
//   slug         nome breve unico, senza spazi né accenti (es. "carnevale-2027")
//   title        titolo mostrato nel calendario
//   date         data nel formato "AAAA-MM-GG" (es. "2027-02-07")
//   time         orario nel formato "HH:MM". Se manca, l’export è giornaliero.
//   endTime      ora di fine "HH:MM", solo per l’export .ics. Lascia "" se sconosciuta.
//                Se precede time, è del giorno dopo.
//   place        luogo
//   category     una tra: "Ragazzi", "Famiglie", "Feste"
//   description  una o due frasi di descrizione
//   freeEntry    true per mostrare «Ingresso libero», false per non mostrare nulla
//   entryLabel   modalità di ingresso se diversa da «Ingresso libero»
//   bookingWhatsApp  numero per informazioni e prenotazioni con prefisso internazionale
//   poster       facoltativo, es. "img/eventi/nome-evento.webp" (sotto frontend/public)
//   posterAlt    facoltativo, breve descrizione della locandina. Se omesso si usa il titolo.
//   shareImage   facoltativo, immagine per la condivisione al posto della locandina
//   posterSize   facoltativo, dimensioni del file in pixel: { width: 864, height: 1232 }.
//                Riserva lo spazio della locandina durante il caricamento.
//
// L’ordine non conta: il sito ordina gli eventi per data e li raggruppa per mese.

const FOLLOW_THE_STAR_ACCESS = {
  entryLabel: "Ingresso a offerta",
  bookingWhatsApp: "+39 329 409 9270",
};

export const EVENTS = [
  {
    slug: "mostrareleone-2026",
    title: 'Mostra scenografica: "Re Leone - Lei Vive in Noi"',
    date: "2026-05-23",
    time: "10:00",
    endTime: "",
    place: "Palazzo del Podestà",
    category: "Feste",
    description:
      'Apertura ufficiale della mostra dedicata alle scenografie, ai costumi e alle maschere del musical "Re Leone - Lei Vive in Noi".',
    freeEntry: true,
    poster: "img/eventi/mostra-re-leone.webp",
    posterAlt:
      "Locandina della mostra scenografica Re Leone – Lei Vive in Noi, al Palazzo del Podestà dal 23 maggio al 2 giugno 2026",
    posterSize: { width: 1273, height: 1800 },
  },
  {
    slug: "sisognaancora-2026",
    title: "Si Sogna Ancora",
    date: "2026-12-03",
    time: "16:00",
    endTime: "17:30",
    place: "Biblioteca G. Carducci",
    category: "Ragazzi",
    description:
      "Presentazione del libro «A Città di Castello... Si sogna ancora, nonostante tutto» scritto dal Club della Lettura dell’Università delle Tre Età di Città di Castello. Il ricavato verrà devoluto all’Oratorio PerDiQua.",
    freeEntry: true,
    poster: "img/eventi/si-sogna-ancora.webp",
    posterAlt:
      "Locandina della presentazione del libro Si sogna ancora, nonostante tutto",
    posterSize: { width: 1051, height: 1525 },
  },
  {
    slug: "ilgiornodopooggi-2026",
    title: "Presentazione «Il Giorno dopo Oggi»",
    date: "2026-12-13",
    time: "17:30",
    endTime: "19:30",
    place: "Chiostro di San Domenico",
    category: "Famiglie",
    description:
      "Presentazione ufficiale del nostro primo libro che parla proprio della nostra comunità. Il passaggio dall’IO al NOI...",
    freeEntry: true,
    poster: "img/eventi/presentazione-il-giorno-dopo-oggi.webp",
    shareImage: "img/eventi/il-giorno-dopo-oggi-condivisione.jpg",
    posterAlt: 'Locandina presentazione "Il Giorno dopo Oggi"',
    posterSize: { width: 1080, height: 1350 },
  },
  {
    slug: "seguilastella-2026",
    title: "Segui la Stella",
    date: "2026-12-19",
    time: "17:00",
    endTime: "22:00",
    place: "Pro Loco di Cerbara",
    category: "Feste",
    description:
      "Giornata dedicata al Natale: pomeriggio di magia, musica e atmosfera natalizia per grandi e piccini!\nPer tutta la giornata saranno attivi Bar e Area Food e tanti spazi natalizi dedicati ai più piccoli.",
    freeEntry: true,
    poster: "img/eventi/segui-la-stella-2026.jpg",
    posterAlt:
      "Locandina rossa di Segui la Stella con una stella dorata e un albero verde. Sabato 19 dicembre, area verde della Pro Loco di Cerbara.",
    posterSize: { width: 1088, height: 1344 },
  },
  {
    slug: "difioreinverso_2-2026",
    title: 'Di Fiore in Verso: "Soffio Di Profumo"',
    date: "2026-12-20",
    time: "17:30",
    endTime: "20:00",
    place: "Oratorio PerDiQua",
    category: "Famiglie",
    description:
      'Secondo incontro dell’appuntamento "Di Fiore in Verso". La Prof.ssa Francesca Battistoni, accompagnata da tre studentesse, continuerà il filo conduttore a tema floreale con "Il Gelsomino Notturno".',
    freeEntry: true,
    poster: "img/eventi/soffio-di-profumo-2026.png",
    posterAlt:
      "Locandina di Soffio di Profumo, con fiori di gelsomino al crepuscolo. Domenica 20 dicembre alle 17:30, ingresso libero. Tè e biscotti.",
    posterSize: { width: 1080, height: 1350 },
  },
  {
    slug: "followthestar_1-2027",
    title: "Follow the Star - One Way Worship",
    date: "2026-12-27",
    time: "21:00",
    endTime: "23:00",
    place: "Teatro Ored’Oro, Trestina",
    category: "Feste",
    description:
      "Concerto di musica cristiana dedicato al Natale con la band One Way Worship.",
    ...FOLLOW_THE_STAR_ACCESS,
    poster: "img/eventi/follow-the-star.webp",
    posterAlt:
      "Locandina di Follow the Star con i Re Magi sotto un cielo stellato",
    posterSize: { width: 864, height: 1232 },
  },
  {
    slug: "followthestar_2-2027",
    title: "Follow the Star - One Way Worship",
    date: "2027-01-05",
    time: "21:00",
    endTime: "23:00",
    place: "Teatro Ored’Oro, Trestina",
    category: "Feste",
    description:
      "Concerto di musica cristiana dedicato al Natale con la band One Way Worship.",
    ...FOLLOW_THE_STAR_ACCESS,
    poster: "img/eventi/follow-the-star.webp",
    posterAlt:
      "Locandina di Follow the Star con i Re Magi sotto un cielo stellato",
    posterSize: { width: 864, height: 1232 },
  },
];
