import { CalendarOff, Hammer } from "lucide-react";
import { Reveal, Eyebrow } from "@/components/site/Reveal";
import { CAMPINO_NAME } from "@/lib/content";
import { useGo } from "@/lib/nav";

export default function Campino() {
  const go = useGo();
  return (
    <section
      data-testid="campino-page"
      className="pt-36 md:pt-44 pb-24 md:pb-36"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-7">
          <Reveal>
            <Eyebrow color="#F39200">{CAMPINO_NAME}</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-4xl sm:text-5xl lg:text-6xl">
              {CAMPINO_NAME}{" "}
              <span className="font-serif italic font-normal text-[#F39200]">
                multisport.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p
              data-testid="campino-status"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#F39200] px-5 py-2 font-mono text-xs uppercase tracking-[0.2em] font-bold text-[#19191B]"
            >
              <Hammer className="h-4 w-4" /> In progetto
            </p>
            <p className="mt-8 max-w-xl text-base md:text-lg text-[#5A5960] leading-relaxed">
              Il {CAMPINO_NAME} dell’Oratorio è in fase di progetto. Questa
              pagina verrà aggiornata con le informazioni sul campo e sulle
              modalità di utilizzo quando sarà operativo.
            </p>
            <button
              data-testid="campino-contact-btn"
              onClick={() => go("contatti")}
              className="mt-8 rounded-full border-2 border-[#19191B] px-6 py-3 font-bold transition-colors duration-300 hover:bg-[#009FE3] hover:border-[#009FE3]"
            >
              Chiedi informazioni
            </button>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="lg:col-span-5">
          <div
            data-testid="campino-booking"
            className="rounded-3xl border-2 border-[#19191B] bg-white p-6 md:p-10 shadow-[12px_12px_0_#F39200]"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] font-bold text-[#5A5960]">
              Prenotazioni
            </p>
            <p className="mt-3 font-display text-3xl font-extrabold tracking-tight">
              Non ancora attive
            </p>
            <p className="mt-3 text-[#5A5960]">
              Le prenotazioni apriranno quando il campo sarà operativo.
            </p>
            <button
              type="button"
              disabled
              data-testid="campino-booking-btn"
              className="mt-6 w-full rounded-full bg-[#19191B] text-white py-4 font-bold opacity-40 cursor-not-allowed"
            >
              Prenota il campo
            </button>
            <div
              data-testid="campino-availability"
              className="mt-8 flex gap-4 items-start border-t border-[#E7E2DA] pt-6"
            >
              <span className="h-11 w-11 shrink-0 rounded-full grid place-items-center bg-[#F3EFEA]">
                <CalendarOff className="h-5 w-5 text-[#19191B]" />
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
        </Reveal>
      </div>
    </section>
  );
}
