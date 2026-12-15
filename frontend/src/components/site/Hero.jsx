import { TitlePeriod } from "./TitlePeriod";
import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { LIBRO } from "@/data/libro";
import {
  CAMPINO_NAME,
  IMG,
  asset,
  scrollToId,
  unsplashSrcSet,
} from "@/lib/content";
import { thumbImage } from "@/lib/thumbs.mjs";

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

const Badge = ({ reducedMotion }) => (
  <motion.svg
    aria-hidden="true"
    viewBox="0 0 120 120"
    className="absolute -left-6 top-[38%] h-28 w-28 md:h-36 md:w-36 z-20"
    animate={reducedMotion ? undefined : { rotate: 360 }}
    transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
  >
    <circle cx="60" cy="60" r="58" fill="#F39200" />
    <defs>
      <path id="c" d="M60 60m-42 0a42 42 0 1 1 84 0a42 42 0 1 1-84 0" />
    </defs>
    <text
      fontSize="10"
      fontWeight="700"
      letterSpacing="2"
      transform="rotate(36 60 60)"
      fill="#19191B"
      fontFamily="JetBrains Mono, monospace"
    >
      {/* Lo spazio finale mantiene la stessa distanza ai due lati del punto di chiusura. */}
      <textPath href="#c" textLength={2 * Math.PI * 42}>PER DI QUA · SI CRESCE INSIEME ·&nbsp;</textPath>
    </text>
    <path
      d="M46 60h28m-9-9 9 9-9 9"
      stroke="#19191B"
      strokeWidth="5"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </motion.svg>
);

const TiltPhoto = ({ reducedMotion }) => {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 120,
    damping: 14,
  });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), {
    stiffness: 120,
    damping: 14,
  });
  const { scrollY } = useScroll();
  const py = useTransform(scrollY, [0, 800], [0, 120]);
  const imgY = useTransform(scrollY, [0, 800], [0, -60]);

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <motion.div
      style={{ y: reducedMotion ? 0 : py }}
      className="relative [perspective:1200px]"
    >
      <motion.div
        ref={ref}
        onMouseMove={reducedMotion ? undefined : onMove}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        initial={
          reducedMotion
            ? false
            : {
                clipPath: "inset(100% 0% 0% 0% round 999px 999px 24px 24px)",
              }
        }
        animate={{
          clipPath: "inset(0% 0% 0% 0% round 999px 999px 24px 24px)",
        }}
        transition={{ duration: 1.4, delay: 0.5, ease }}
        style={{
          rotateX: reducedMotion ? 0 : rx,
          rotateY: reducedMotion ? 0 : ry,
          transformStyle: "preserve-3d",
        }}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-3xl bg-[#19191B] shadow-[0_40px_80px_-30px_rgba(214,11,82,0.45)]"
        data-testid="hero-photo"
      >
        <motion.img
          style={{ y: reducedMotion ? 0 : imgY, scale: 1.18 }}
          src={IMG.hero}
          srcSet={unsplashSrcSet(IMG.hero)}
          sizes="(min-width: 1400px) 620px, (min-width: 1024px) 45vw, 100vw"
          alt="Ragazzi che giocano insieme"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#19191B]/70 via-transparent to-transparent" />
        <div
          className="absolute bottom-6 left-6 right-6 text-white"
          style={{ transform: "translateZ(60px)" }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/90">
            Foto illustrativa
          </p>
          <p className="font-serif italic text-3xl mt-1">giocare insieme</p>
        </div>
      </motion.div>
      <Badge reducedMotion={reducedMotion} />
    </motion.div>
  );
};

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
          <motion.p
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-[#D60B52] flex items-center gap-3"
          >
            <span className="h-2 w-2 rounded-full bg-[#D60B52] motion-safe:animate-pulse" />{" "}
            Oratorio · Organizzazione di Volontariato
          </motion.p>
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
            <Line i={1} reducedMotion={reducedMotion}>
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
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.9, ease }}
            className="mt-10 max-w-xl"
          >
            <p className="text-base md:text-lg text-[#5A5960] leading-relaxed">
              PerDiQua è l’oratorio di Cerbara: un cortile, un salone e tanti
              volontari che ogni settimana accolgono bambini, ragazzi e
              famiglie. Gioco, studio, festa — e la strada si fa insieme. Il{" "}
              {CAMPINO_NAME}, il nostro futuro campo multisport, è in progetto.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                data-testid="hero-activities-btn"
                onClick={() => scrollToId("attivita")}
                className="group inline-flex items-center gap-3 rounded-full bg-[#D60B52] text-white pl-6 pr-2 py-2 font-bold transition-[transform,background-color] duration-300 hover:bg-[#B50944] motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 motion-reduce:transition-none"
              >
                Scopri le attività
                <span className="h-10 w-10 rounded-full bg-white text-[#D60B52] grid place-items-center motion-safe:transition-transform duration-500 motion-safe:group-hover:rotate-[-45deg]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
              <button
                data-testid="hero-events-btn"
                onClick={() => scrollToId("eventi")}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#19191B] px-6 py-3 font-bold transition-colors duration-300 motion-reduce:transition-none hover:bg-[#009FE3] hover:border-[#009FE3]"
              >
                Prossimi eventi <ArrowDownRight className="h-4 w-4" />
              </button>
            </div>
            {/* Richiamo al libro: aggiorna il testo quando cambia la disponibilità. */}
            <Link
              to="/libro"
              data-testid="hero-book-launch"
              className="group mt-6 flex w-full max-w-sm items-center gap-5 border-t border-[#39275B]/20 pl-1 pt-5 text-[#39275B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:gap-6"
            >
              <img
                {...thumbImage(LIBRO.cover, "cover", asset)}
                sizes="(min-width: 640px) 68px, 60px"
                alt=""
                width={LIBRO.coverSize.width}
                height={LIBRO.coverSize.height}
                className="h-auto w-[60px] shrink-0 -rotate-3 shadow-lg sm:w-[68px] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-0 motion-safe:group-focus-visible:rotate-0"
              />
              <span className="min-w-0">
                <span className="block font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-[1.7rem]">
                  {LIBRO.title}
                </span>
                <span className="mt-1 block text-sm text-[#5A5960]">
                  Disponibile in oratorio<span className="sr-only"> fino a esaurimento scorte</span>
                </span>
                <span className="mt-3 inline-block font-bold underline decoration-2 underline-offset-4 group-hover:text-[#D60B52] group-focus-visible:text-[#D60B52]">
                  Scopri il libro
                </span>
              </span>
            </Link>
          </motion.div>
        </div>
        <div className="lg:col-span-5 px-6 sm:px-16 lg:px-0">
          <TiltPhoto reducedMotion={reducedMotion} />
        </div>
      </div>
    </section>
  );
};
