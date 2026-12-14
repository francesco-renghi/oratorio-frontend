import { EVENTS } from "../src/data/events.js";
import { eventPath } from "../src/lib/event-links.mjs";
import { oneLine, writeStaticPage } from "./static-page.mjs";

const fullDate = new Intl.DateTimeFormat("it-IT", { dateStyle: "full", timeZone: "UTC" });

// Data, ora e luogo davanti alla descrizione: compaiono nei risultati di ricerca e nelle anteprime.
const describeEvent = (event) => {
  const date = fullDate.format(new Date(`${event.date}T00:00:00Z`));
  const when = [date.charAt(0).toUpperCase() + date.slice(1), event.time && `ore ${event.time}`, event.place]
    .filter(Boolean)
    .join(", ");
  return oneLine(`${when}. ${event.description ?? ""}`);
};

// Una pagina statica per evento in docs/eventi/<slug>/. Restituisce gli indirizzi creati.
export function generateEventPages(docs) {
  return EVENTS.map((event) =>
    writeStaticPage(docs, {
      segments: ["eventi", event.slug],
      hashPath: eventPath(event.slug),
      title: event.title,
      description: describeEvent(event),
      image: event.shareImage ?? event.poster,
      imageAlt: event.posterAlt ?? event.title,
      linkText: "Apri il dettaglio dell’evento",
    }),
  );
}
