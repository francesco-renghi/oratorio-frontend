import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { CAMPINO_NAME, IMG, scrollToId } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1];

const Line = ({ children, i, className = "" }) => (
  <span className="block overflow-hidden pb-[0.08em]">
    <motion.span
      className={`block ${className}`}
      initial={{ y: "110%" }}
      animate={{ y: 0 }}
      transition={{ duration: 1.1, delay: 0.15 + i * 0.13, ease }}
    >
      {children}
    </motion.span>
  </span>
);

const Badge = () => (
  <motion.svg
    viewBox="0 0 120 120"
    className="absolute -left-6 top-[38%] h-28 w-28 md:h-36 md:w-36 z-20"
    animate={{ rotate: 360 }}
    transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
  >
    <circle cx="60" cy="60" r="58" fill="#F39200" />
    <defs>
      <path id="c" d="M60 60m-42 0a42 42 0 1 1 84 0a42 42 0 1 1-84 0" />
    </defs>
    <text
      fontSize="10"
      fontWeight="700"
      letterSpacing="1.4"
      fill="#19191B"
      fontFamily="JetBrains Mono, monospace"
    >
      <textPath href="#c">PER DI QUA · SI CRESCE · CERBARA · </textPath>
    </text>
    <path
      d="M44 60h28m-9-9 9 9-9 9"
      stroke="#19191B"
      strokeWidth="5"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </motion.svg>
);

const TiltPhoto = () => {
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
    <motion.div style={{ y: py }} className="relative [perspective:1200px]">
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        initial={{
          clipPath: "inset(100% 0% 0% 0% round 999px 999px 24px 24px)",
        }}
        animate={{
          clipPath: "inset(0% 0% 0% 0% round 999px 999px 24px 24px)",
        }}
        transition={{ duration: 1.4, delay: 0.5, ease }}
        style={{
          rotateX: rx,
          rotateY: ry,
          transformStyle: "preserve-3d",
        }}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-3xl bg-[#19191B] shadow-[0_40px_80px_-30px_rgba(214,11,82,0.45)]"
        data-testid="hero-photo"
      >
        <motion.img
          style={{ y: imgY, scale: 1.18 }}
          src={IMG.hero}
          alt="Ragazzi che giocano insieme"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#19191B]/70 via-transparent to-transparent" />
        <div
          className="absolute bottom-6 left-6 right-6 text-white"
          style={{ transform: "translateZ(60px)" }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/90">
            Cerbara · Alta Valle del Tevere
          </p>
          <p className="font-serif italic text-3xl mt-1">
            un cortile aperto a tutti
          </p>
        </div>
      </motion.div>
      <Badge />
    </motion.div>
  );
};

export const Hero = () => (
  <section
    id="top"
    data-testid="hero-section"
    className="relative overflow-hidden pt-28 md:pt-36 pb-20 md:pb-28"
  >
    <div
      aria-hidden
      className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-[#009FE3]/15 blur-3xl"
    />
    <div className="mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
      <div className="lg:col-span-7">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-[#D60B52] flex items-center gap-3"
        >
          <span className="h-2 w-2 rounded-full bg-[#D60B52] animate-pulse" />{" "}
          Oratorio · Organizzazione di Volontariato
        </motion.p>
        <h1
          data-testid="hero-title"
          className="mt-6 font-display font-extrabold tracking-[-0.045em] leading-[0.88] text-[17vw] sm:text-[13vw] lg:text-[8.6vw] xl:text-[132px] text-[#19191B]"
        >
          <Line i={0}>
            <span className="text-[#D60B52]">Per</span>
            {""}
            <span className="text-[#F39200]">Di</span>
            {""}
            <span className="text-[#009FE3]">Qua</span>
          </Line>
          <Line i={1}>
            <span className="font-serif italic font-normal tracking-[-0.02em]">
              si cresce
            </span>
          </Line>
          <Line i={2}>
            <span className="relative inline-block">
              insieme
              <motion.svg
                viewBox="0 0 300 20"
                className="absolute left-0 -bottom-1 w-full h-[0.18em]"
                initial={{ pathLength: 0 }}
              >
                <motion.path
                  d="M4 14 C 80 2, 200 2, 296 12"
                  stroke="#F39200"
                  strokeWidth="7"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    delay: 1.2,
                    duration: 1,
                    ease,
                  }}
                />
              </motion.svg>
            </span>
            <span className="text-[#009FE3]">.</span>
          </Line>
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.9, ease }}
          className="mt-10 max-w-xl"
        >
          <p className="text-base md:text-lg text-[#5A5960] leading-relaxed">
            PerDiQua è l’oratorio di Cerbara: un cortile, il {CAMPINO_NAME}, un
            salone e tanti volontari che ogni settimana accolgono bambini,
            ragazzi e famiglie. Gioco, studio, festa — e la strada si fa
            insieme.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              data-testid="hero-activities-btn"
              onClick={() => scrollToId("attivita")}
              className="group inline-flex items-center gap-3 rounded-full bg-[#D60B52] text-white pl-6 pr-2 py-2 font-bold transition-[transform,background-color] duration-300 hover:bg-[#B50944] hover:-translate-y-0.5 active:scale-95"
            >
              Scopri le attività
              <span className="h-10 w-10 rounded-full bg-white text-[#D60B52] grid place-items-center transition-transform duration-500 group-hover:rotate-[-45deg]">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
            <button
              data-testid="hero-events-btn"
              onClick={() => scrollToId("eventi")}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#19191B] px-6 py-3 font-bold transition-colors duration-300 hover:bg-[#009FE3] hover:border-[#009FE3]"
            >
              Prossimi eventi <ArrowDownRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>
      <div className="lg:col-span-5 px-6 sm:px-16 lg:px-0">
        <TiltPhoto />
      </div>
    </div>
  </section>
);
