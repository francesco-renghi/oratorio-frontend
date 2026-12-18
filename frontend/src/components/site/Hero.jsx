import { TitlePeriod } from "./TitlePeriod";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { LIBRO } from "@/data/libro";
import { CAMPINO_NAME, asset } from "@/lib/content";
import { sectionPath } from "@/lib/nav";

const ease = [0.16, 1, 0.3, 1];

const Line = ({ children, i, reducedMotion, className = "" }) => (
  <span className="block overflow-hidden pb-[0.08em]">
    <motion.span
      className={`block ${className}`}
      initial={reducedMotion ? false : { y: "110%" }}
      animate={{ y: 0 }}
      transition={{ duration: 1.1, delay: 0.15 + i * 0.13, ease }}
    >
      {children}
    </motion.span>
  </span>
);

const BookLink = motion.create(Link);

const BookInvitation = ({ reducedMotion }) => (
  <BookLink
    to="/libro"
    state={{ focusDestination: true }}
    data-testid="hero-book-launch"
    initial={reducedMotion ? false : "start"}
    whileInView={reducedMotion ? undefined : "visible"}
    viewport={{ once: true, margin: "0px 0px -180px 0px" }}
    className="group relative isolate mx-auto flex w-full max-w-[500px] flex-col items-center rounded-3xl px-5 pb-12 pt-[15%] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 lg:col-span-5"
    style={{ color: LIBRO.coverShadowColor }}
  >
    <motion.svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      viewBox="0 0 500 700"
      preserveAspectRatio="none"
      variants={{
        start: { opacity: 0.65, scale: 0.92 },
        visible: { opacity: 1, scale: 1 },
      }}
      transition={{ duration: 0.7, ease }}
    >
      <path
        fill={LIBRO.editorialColor}
        d="M288 4
           C390 -15 471 38 481 136
           C490 220 442 252 473 346
           C515 473 509 554 433 626
           C371 685 282 709 179 693
           C79 677 23 615 38 526
           C54 434 66 414 20 307
           C-25 202 4 72 107 42
           C175 22 222 16 288 4Z"
      />
    </motion.svg>
    <motion.span
      className="block w-[64%] origin-left"
      style={{ transformPerspective: 1000 }}
      variants={{
        start: { y: 14, rotate: 8, rotateY: -26 },
        visible: { y: 0, rotate: 0, rotateY: 0 },
      }}
      transition={{ delay: 0.12, duration: 0.8, ease: [0.22, 0.75, 0.3, 1] }}
    >
      <span className="relative block -rotate-3 overflow-hidden rounded-l-[2px] rounded-r-[1px] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-0 motion-safe:group-hover:-translate-y-1 motion-safe:group-focus-visible:rotate-0 motion-safe:group-focus-visible:-translate-y-1 motion-safe:group-active:scale-[0.98]">
        <img
          src={asset(LIBRO.cover)}
          width={LIBRO.coverSize.width}
          height={LIBRO.coverSize.height}
          alt={LIBRO.title}
          className="block h-auto w-full"
        />
        {/* Piega della brossura e luce sulla carta, senza bordi sovrapposti. */}
        <span
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: "linear-gradient(90deg, #19191b29, #ffffff24 1%, #19191b17 2.5%, transparent 6%, transparent 78%, #ffffff12 94%, #19191b08)",
          }}
        />
        {!reducedMotion && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,#ffffff52,transparent_70%)]"
            variants={{ start: { x: "-100%" }, visible: { x: "100%" } }}
            transition={{ delay: 0.2, duration: 0.75, ease: "easeInOut" }}
          />
        )}
      </span>
    </motion.span>
    <motion.span
      className="mt-10 flex flex-col items-center"
      variants={{
        start: { opacity: 0, y: 12 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ delay: 0.32, duration: 0.5, ease }}
    >
      <span
        className="inline-flex items-center gap-4 rounded-full py-2 pl-6 pr-2 text-lg font-bold text-white"
        style={{ backgroundColor: LIBRO.coverShadowColor }}
      >
        Scopri il libro
        <span className="grid h-10 w-10 place-items-center rounded-full bg-white" style={{ color: LIBRO.coverShadowColor }}>
          <ArrowRight aria-hidden="true" className="h-5 w-5 motion-safe:transition-transform motion-safe:group-hover:-rotate-45 motion-safe:group-focus-visible:-rotate-45" />
        </span>
      </span>
      <span className="mt-3 text-center text-sm font-semibold">
        Disponibile in oratorio
        <span className="sr-only"> fino a esaurimento scorte</span>
      </span>
    </motion.span>
  </BookLink>
);

export const Hero = () => {
  const reducedMotion = useReducedMotion();
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative overflow-hidden pt-28 md:pt-36 pb-20 md:pb-28"
    >
      <div
        aria-hidden
        className="site-hero-glow pointer-events-none absolute rounded-full bg-[#009FE3]/15"
      />
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <div className="lg:col-span-7">
          <h1
            data-testid="hero-title"
            className="site-hero-title mt-6 font-display font-extrabold tracking-[-0.045em] leading-[0.88] text-[17vw] sm:text-[13vw] lg:text-[8.6vw] xl:text-[132px] text-[#19191B]"
          >
            <Line i={0} reducedMotion={reducedMotion}>
              <span className="text-[#D60B52]">Per</span>
              {""}
              <span className="text-[#F39200]">Di</span>
              {""}
              <span className="text-[#009FE3]">Qua</span>
            </Line>
            <Line i={1} reducedMotion={reducedMotion} className="hero-tagline">
              <span className="font-serif italic font-normal tracking-[-0.02em]">
                si cresce
              </span>
            </Line>
            <Line i={2} reducedMotion={reducedMotion}>
              <span className="relative inline-block">
                insieme
                <motion.svg
                  viewBox="0 0 300 20"
                  className="absolute left-0 -bottom-1 w-full h-[0.18em]"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M4 14 C 80 2, 200 2, 296 12"
                    stroke="#F39200"
                    strokeWidth="7"
                    fill="none"
                    strokeLinecap="round"
                    initial={reducedMotion ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      delay: 1.2,
                      duration: 1,
                      ease,
                    }}
                  />
                </motion.svg>
              </span>
              <TitlePeriod color="#009FE3" />
            </Line>
          </h1>
          <div className="mt-10 max-w-xl">
            <p className="text-base md:text-lg text-[#5A5960] leading-relaxed">
              PerDiQua è l’oratorio di Cerbara: un cortile, un salone e tanti
              volontari che ogni settimana accolgono bambini, ragazzi e
              famiglie. Gioco, studio, festa e la strada si fa insieme. Il{" "}
              {CAMPINO_NAME}, il nostro futuro campo multisport, è in progetto.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                data-testid="hero-activities-btn"
                to={sectionPath("attivita")}
                className="group inline-flex items-center gap-3 rounded-full bg-[#D60B52] text-white pl-6 pr-2 py-2 font-bold transition-[transform,background-color] duration-300 hover:bg-[#B50944] motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 motion-reduce:transition-none"
              >
                Scopri le attività
                <span className="h-10 w-10 rounded-full bg-white text-[#D60B52] grid place-items-center motion-safe:transition-transform duration-500 motion-safe:group-hover:rotate-[-45deg]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
              <Link
                data-testid="hero-events-btn"
                to={sectionPath("eventi")}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#19191B] px-6 py-3 font-bold transition-colors duration-300 motion-reduce:transition-none hover:bg-[#009FE3] hover:border-[#009FE3]"
              >
                Prossimi eventi <ArrowDownRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
        <BookInvitation reducedMotion={reducedMotion} />
      </div>
    </section>
  );
};
