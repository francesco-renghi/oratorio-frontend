// Date fittizie per un calendario di prova che attraversa il cambio di periodo.
export const CAMPINO_PREVIEW_RANGE = { from: "2027-06-18", through: "2027-07-01" };

// Riferimento fisso per provare anche i turni già trascorsi.
export const CAMPINO_PREVIEW_NOW = CAMPINO_PREVIEW_RANGE.from + "T08:15";

const evening = { open: "19:00", close: "22:00" };

// Ogni periodo definisce le fasce prenotabili, con estremi inclusivi.
export const CAMPINO_PERIODS = [
  {
    from: "2026-09-14",
    through: "2027-06-20",
    windows: [{ open: "08:00", close: "14:00" }, evening],
  },
  {
    from: "2027-06-21",
    through: "2027-09-05",
    windows: [evening],
  },
];

// I blocchi valgono per tutto il campo. Senza starts coprono la giornata intera.
// through è facoltativo e inclusivo. L’ultimo blocco applicabile ha precedenza.
export const CAMPINO_BLOCKS = [
  { from: "2027-06-18", starts: ["08:00", "09:00", "20:00"], status: "occupied" },
  { from: "2027-06-18", starts: ["11:00", "19:00"], status: "reserved" },
  { from: "2027-06-19", status: "reserved" },
  { from: "2027-06-20", status: "occupied" },
  { from: "2027-06-21", starts: ["19:00"], status: "reserved" },
  { from: "2027-06-21", starts: ["20:00"], status: "occupied" },
  { from: "2027-06-23", status: "reserved" },
  { from: "2027-06-25", through: "2027-06-27", starts: ["21:00"], status: "occupied" },
];
