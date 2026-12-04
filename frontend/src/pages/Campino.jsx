import { CalendarOff, Hammer } from "lucide-react";
import {
  PageHeading, PageReveal, controlFocus, outlineAction, pageContainer, pageLead, pageTop,
} from "@/components/site/InternalPage";
import { CAMPINO_NAME } from "@/lib/content";
import { useGo } from "@/lib/nav";

export default function Campino() {
  const go = useGo();
  return (
    <section
      data-testid="campino-page"
      className={`${pageTop} pb-24 md:pb-36`}
    >
      <div className={`${pageContainer} grid items-center gap-10 lg:grid-cols-12 lg:gap-12`}>
        <div className="min-w-0 lg:col-span-7">
          <PageHeading eyebrow={CAMPINO_NAME} color="#F39200">
            {CAMPINO_NAME}{" "}
            <span className="font-serif italic font-normal text-[#F39200]">
              multisport.
            </span>
          </PageHeading>
          <PageReveal delay={0.2}>
            <p
              data-testid="campino-status"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#F39200] px-5 py-2 font-mono text-xs uppercase tracking-[0.2em] font-bold text-[#19191B]"
            >
              <Hammer aria-hidden="true" className="h-4 w-4" /> In progetto
            </p>
            <p className={`mt-8 ${pageLead}`}>
              Il {CAMPINO_NAME} dell’Oratorio è in fase di progetto. Questa
              pagina verrà aggiornata con le informazioni sul campo e sulle
              modalità di utilizzo quando sarà operativo.
            </p>
            <button
              data-testid="campino-contact-btn"
              onClick={() => go("contatti")}
              type="button"
              className={`mt-8 ${outlineAction} ${controlFocus}`}
            >
              Chiedi informazioni
            </button>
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
                <CalendarOff aria-hidden="true" className="h-5 w-5 text-[#19191B]" />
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
