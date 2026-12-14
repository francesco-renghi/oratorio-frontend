import { Link } from "react-router-dom";
import {
  PageHeading,
  PageReveal,
  controlFocus,
  outlineAction,
  pageContainer,
  pageLead,
  pageTop,
} from "@/components/site/InternalPage";
import { CALENDAR_PATH } from "@/lib/events";
import { usePageMeta } from "@/lib/meta";

export default function NotFound() {
  usePageMeta("Pagina non trovata");
  return (
    <section
      data-testid="not-found-page"
      className={`${pageContainer} ${pageTop} pb-24 md:pb-36`}
    >
      <PageHeading eyebrow="Pagina non trovata" color="#D60B52" withPeriod>
        Qui non c’è niente
      </PageHeading>
      <PageReveal delay={0.2}>
        <p className={`mt-8 ${pageLead}`}>
          L’indirizzo che hai aperto non corrisponde a nessuna pagina del sito.
          Forse è cambiato, oppure c’è un errore di battitura.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className={`${outlineAction} ${controlFocus}`}>
            Torna alla homepage
          </Link>
          <Link to={CALENDAR_PATH} className={`${outlineAction} ${controlFocus}`}>
            Vedi gli eventi
          </Link>
        </div>
      </PageReveal>
    </section>
  );
}
