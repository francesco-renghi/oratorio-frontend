import { ArrowUpRight, CalendarOff, Hammer } from "lucide-react";
import { Link } from "react-router-dom";
import { CampinoBooking } from "@/components/site/CampinoBooking";
import {
  PageHeading,
  PageReveal,
  controlFocus,
  outlineAction,
  pageContainer,
  pageLead,
  pageTop,
} from "@/components/site/InternalPage";
import { CAMPINO_NAME, CAMPINO_STATUS } from "@/lib/content";
import { usePageMeta } from "@/lib/meta";

// Riattivare solo per riprendere la revisione del prototipo dimostrativo.
const bookingPreviewEnabled = false;

export default function Campino() {
  usePageMeta(
    CAMPINO_NAME,
    `Il ${CAMPINO_NAME}, il futuro campo multisport dell’Oratorio PerDiQua a Cerbara, è in fase di progetto.`,
  );
  return bookingPreviewEnabled ? <CampinoPreview /> : <CampinoProject />;
}

function CampinoProject() {
  return (
    <section data-testid="campino-page" className={`${pageTop} pb-24 md:pb-36`}>
      <div
        className={`${pageContainer} grid items-center gap-10 lg:grid-cols-12 lg:gap-12`}
      >
        <div className="min-w-0 lg:col-span-7">
          <PageHeading eyebrow="Sport" color="#F39200" withPeriod>
            {CAMPINO_NAME}
          </PageHeading>
          <PageReveal delay={0.2}>
            <p
              data-testid="campino-status"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#F39200] px-5 py-2 font-mono text-xs uppercase tracking-[0.2em] font-bold text-[#19191B]"
            >
              <Hammer aria-hidden="true" className="h-4 w-4" /> {CAMPINO_STATUS}
            </p>
            <p className={`mt-8 ${pageLead}`}>
              Il {CAMPINO_NAME} dell’Oratorio è in fase di progetto. Questa
              pagina verrà aggiornata con le informazioni sul campo e sulle
              modalità di utilizzo quando sarà operativo.
            </p>
            <Link
              data-testid="campino-contact-btn"
              to="/"
              state={{ scrollTo: "contatti" }}
              className={`mt-8 ${outlineAction} ${controlFocus}`}
            >
              Chiedi informazioni
            </Link>
          </PageReveal>
        </div>
        <PageReveal delay={0.15} className="min-w-0 pr-3 lg:col-span-5">
          <div
            data-testid="campino-booking"
            className="rounded-3xl border-2 border-[#19191B] bg-white p-6 md:p-10 shadow-[12px_12px_0_#F39200]"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] font-bold text-[#5A5960]">
              Prenotazioni
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight">
              Non ancora attive
            </h2>
            <p className="mt-3 text-[#5A5960]">
              Le prenotazioni apriranno quando il campo sarà operativo.
            </p>
            <button
              type="button"
              disabled
              data-testid="campino-booking-btn"
              className="mt-6 w-full cursor-not-allowed rounded-full border border-[#E7E2DA] bg-[#F3EFEA] px-4 py-4 font-bold text-[#5A5960]"
            >
              Prenota il campo
            </button>
            <div
              data-testid="campino-availability"
              className="mt-8 flex gap-4 items-start border-t border-[#E7E2DA] pt-6"
            >
              <span className="h-11 w-11 shrink-0 rounded-full grid place-items-center bg-[#F3EFEA]">
                <CalendarOff
                  aria-hidden="true"
                  className="h-5 w-5 text-[#19191B]"
                />
              </span>
              <div>
                <p className="font-semibold text-[#19191B]">
                  Calendario delle disponibilità
                </p>
                <p className="text-sm text-[#5A5960]">
                  Verrà pubblicato qui quando il campo sarà operativo.
                </p>
              </div>
            </div>
          </div>
        </PageReveal>
      </div>
    </section>
  );
}

function CampinoPreview() {
  return (
    <div
      data-testid="campino-page"
      className={`campino-page ${pageTop} pb-20 md:pb-28`}
    >
      <div className={pageContainer}>
        <PageHeading
          eyebrow="Anteprima prenotazioni"
          color="#F39200"
          compact
          withPeriod
        >
          {CAMPINO_NAME}
        </PageHeading>
        <PageReveal className={`mt-4 max-w-2xl ${pageLead}`}>
          Il campo dell’Oratorio a Cerbara è in progetto. Qui puoi provare a
          scegliere uno sport e un turno con disponibilità di esempio.
        </PageReveal>
        <div className="mt-8 sm:mt-10">
          <CampinoBooking />
        </div>
        <div className="mt-10 border-t border-[#E7E2DA] pt-5">
          <Link
            to="/"
            state={{ scrollTo: "contatti" }}
            className={`${outlineAction} ${controlFocus} text-sm`}
          >
            Proponi un torneo o una festa{" "}
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </div>
    </div>
  );
}
