import { CAMPINO_NAME } from "@/lib/content";

// CALENDARIO EVENTI
// Per aggiungere, modificare o togliere un evento basta cambiare questo elenco.
// Ogni evento è un blocco tra parentesi graffe { ... } seguito da una virgola.
//
//   slug         nome breve unico, senza spazi né accenti (es. "carnevale-2027")
//   title        titolo mostrato nel calendario
//   date         data nel formato "AAAA-MM-GG" (es. "2027-02-07")
//   time         orario nel formato "HH:MM"
//   place        luogo
//   category     una tra: "Ragazzi", "Famiglie", "Feste"
//   description  una o due frasi di descrizione
//   freeEntry    true per mostrare «Ingresso libero», false per non mostrare nulla
//   poster       facoltativo, es. "img/eventi/nome-evento.webp" (sotto frontend/public)
//   posterAlt    facoltativo, breve descrizione della locandina. Se omesso si usa il titolo.
//   posterSize   facoltativo, dimensioni del file in pixel: { width: 864, height: 1232 }.
//                Riserva lo spazio della locandina durante il caricamento.
//
// L’ordine non conta: il sito ordina gli eventi per data e li raggruppa per mese.

export const EVENTS = [
  {
    slug: "sisognaancora-2026",
    title: "Si Sogna Ancora",
    date: "2026-12-03",
    time: "16:30",
    place: "Biblioteca G. Carducci",
    category: "Ragazzi",
    description:
      "Presentazione del libro «A Città di Castello... Si sogna ancora, nonostante tutto» scritto dal Club della Lettura dell’Università della Terza Età di Città di Castello. Il ricavato verrà devoluto all’Oratorio PerDiQua.",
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
    place: "Chiostro di San Domenico",
    category: "Famiglie",
    description:
      "Presentazione ufficiale del nostro primo libro che parla proprio della nostra comunità. Il passaggio dall’IO al NOI...",
    freeEntry: true,
    poster: "img/eventi/il-giorno-dopo-oggi.webp",
    posterAlt: "Copertina di Il Giorno dopo Oggi, con foglie gialle di ginkgo",
    posterSize: { width: 1058, height: 1600 },
  },
  {
    slug: "seguilastella-2026",
    title: "Segui la Stella",
    date: "2026-12-19",
    time: "17:00",
    place: "Pro Loco di Cerbara",
    category: "Feste",
    description:
      'Giornata dedicata al Natale: canti, musica, sfilata dei "Babbi Natale", laboratori per bimbi e tanto cibo!',
    freeEntry: true,
    poster: "img/eventi/segui-la-stella.webp",
    posterAlt: "Scritta Segui la Stella su uno sfondo stellato",
    posterSize: { width: 1600, height: 1600 },
  },
  {
    slug: "difioreinverso_2-2026",
    title: "Di Fiore in Verso: Il Gelsomino Notturno",
    date: "2026-12-20",
    time: "18:00",
    place: "Oratorio PerDiQua",
    category: "Famiglie",
    description:
      'Secondo incontro dell’appuntamento \"Di Fiore in Verso\". La prof.ssa Francesca Battistoni, accompagnata dalle sue studentesse, ci racconterà la poesia "Il Gelsomino Notturno" di Giovanni Pascoli.',
    freeEntry: true,
  },
  {
    slug: "followthestar_1-2027",
    title: "Follow the Star - One Way Worship",
    date: "2026-12-27",
    time: "21:00",
    place: "Oratorio Ored’Oro, Trestina",
    category: "Feste",
    description:
      "Concerto di musica cristiana dedicato al Natale con la band One Way Worship.",
    freeEntry: false,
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
    place: "Oratorio Ored’Oro, Trestina",
    category: "Feste",
    description:
      "Concerto di musica cristiana dedicato al Natale con la band One Way Worship.",
    freeEntry: false,
    poster: "img/eventi/follow-the-star.webp",
    posterAlt:
      "Locandina di Follow the Star con i Re Magi sotto un cielo stellato",
    posterSize: { width: 864, height: 1232 },
  },
];
