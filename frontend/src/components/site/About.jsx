import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal, Eyebrow } from "./Reveal";
import { asset } from "@/lib/content";

const VALUES = [
  {
    n: "01",
    t: "Accoglienza",
    d: "Qui nessuno resta fuori dal cortile: ogni bambino e ogni famiglia è il benvenuto.",
    c: "#D60B52",
  },
  {
    n: "02",
    t: "Educazione",
    d: "Crescere con lo stile dell’oratorio: ascolto, responsabilità e fiducia.",
    c: "var(--site-text-blue)",
  },
  {
    n: "03",
    t: "Comunità",
    d: "Volontari di ogni età che mettono tempo e cuore a servizio del paese.",
    c: "var(--site-text-orange)",
  },
];

export const About = () => {
  const reducedMotion = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-2%", "2%"]);

  return (
    <section
      id="chi-siamo"
      ref={ref}
      data-testid="about-section"
      className="py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 grid md:grid-cols-12 gap-12 md:gap-10">
        <div className="md:col-span-5 md:sticky md:top-28 self-start">
          <Reveal>
            <div className="relative aspect-square overflow-hidden rounded-t-full bg-[#F3EFEA]">
              <motion.img
                style={{ y: reducedMotion ? 0 : y, scale: 1.05 }}
                src={asset("img/oratorio-fuori-800.webp")}
                srcSet={`${asset("img/oratorio-fuori-800.webp")} 800w, ${asset("img/oratorio-fuori-1200.webp")} 1200w, ${asset("img/oratorio-fuori.webp")} 1600w`}
                sizes="(min-width: 1400px) 527px, (min-width: 768px) calc(41.667vw - 57px), calc(100vw - 40px)"
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                alt="Ingresso e facciata dell’Oratorio PerDiQua a Cerbara"
                className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
              />
            </div>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-[#5A5960]">
              43°29’ N · 12°14’ E — Cerbara, Città di Castello (PG)
            </p>
          </Reveal>
        </div>
        <div className="min-w-0 md:col-span-7 md:pl-10">
          <Reveal>
            <Eyebrow>Chi siamo</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-4xl sm:text-5xl lg:text-6xl text-[#19191B]">
              Un cartello all’incrocio che dice:{" "}
              <span className="font-serif italic font-normal text-[#D60B52]">
                “vieni, è per di qua”.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 text-base md:text-lg text-[#5A5960] leading-relaxed max-w-2xl">
              L’Oratorio PerDiQua è un’Organizzazione di Volontariato (ODV) nata
              dalla comunità di Cerbara, nell’Alta Valle del Tevere. Animiamo
              gli spazi dell’oratorio con attività educative, sportive e
              ricreative per bambini, ragazzi e famiglie, in modo gratuito e
              aperto a tutti.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-px bg-[#E7E2DA] border border-[#E7E2DA]">
            {VALUES.map((v, i) => (
              <Reveal key={v.n} delay={0.1 * i}>
                <div
                  data-testid={`about-value-${v.n}`}
                  className="group bg-[#FAF8F5] p-6 md:p-8 flex gap-6 items-start transition-colors duration-500 hover:bg-white"
                >
                  <span
                    className="font-mono text-sm font-bold"
                    style={{ color: v.c }}
                  >
                    {v.n}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight transition-transform duration-500 group-hover:translate-x-2">
                      {v.t}
                    </h3>
                    <p className="mt-2 text-[#5A5960]">{v.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
