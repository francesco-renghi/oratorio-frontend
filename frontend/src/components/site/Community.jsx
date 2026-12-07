import { Reveal, Eyebrow } from "./Reveal";
import { asset } from "@/lib/content";

// COMUNITÀ E VOLONTARI
// Per aggiungere una foto dell’Oratorio o dei volontari: salvala in frontend/public/img/
// e scrivi qui il percorso (es. "img/volontari.webp"). Finché è vuoto la sezione mostra solo il testo.
const PHOTO = { src: "", alt: "I volontari dell’Oratorio PerDiQua" };

export const Community = () => (
  <section
    id="comunita"
    data-testid="community-section"
    className="pt-16 md:pt-20 pb-24 md:pb-32"
  >
    <div className="mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-12 gap-10 items-center">
      <div className={PHOTO.src ? "lg:col-span-7" : "lg:col-span-10"}>
        <Reveal>
          <Eyebrow color="var(--site-text-orange)">Comunità e volontari</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 font-display font-extrabold tracking-[-0.03em] leading-[1.05] text-3xl sm:text-4xl lg:text-5xl text-[#19191B]">
            L’Oratorio PerDiQua prende vita grazie alle persone che mettono a
            disposizione{" "}
            <span className="font-serif italic font-normal text-[#D60B52]">
              tempo, idee e competenze.
            </span>
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-2xl text-base md:text-lg text-[#5A5960] leading-relaxed">
            Da questo impegno condiviso nascono occasioni per incontrarsi, fare
            teatro e dare forma a nuovi progetti.
          </p>
        </Reveal>
      </div>
      {PHOTO.src && (
        <Reveal delay={0.15} className="lg:col-span-5">
          <img
            data-testid="community-photo"
            src={asset(PHOTO.src)}
            alt={PHOTO.alt}
            loading="lazy"
            className="w-full rounded-3xl border-2 border-[#19191B] shadow-[12px_12px_0_#F39200]"
          />
        </Reveal>
      )}
    </div>
  </section>
);
