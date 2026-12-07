import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { asset } from "@/lib/content";
import { LIBRO } from "@/data/libro";
import { PRODUCTIONS, TEATRO_TEASER } from "@/data/teatro";

const POSTERS = PRODUCTIONS.filter((p) => p.image);
const frame = "border-2 border-[#19191B] bg-white";

const More = ({ to, testid, color, children }) => (
  <Link
    to={to}
    data-testid={testid}
    className="group mt-8 inline-flex items-center gap-3 rounded-full border-2 border-[#19191B] px-6 py-3 font-bold text-[#19191B] transition-colors duration-300 hover:text-white hover:bg-[#19191B]"
  >
    {children}{" "}
    <ArrowRight
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
      style={{ color }}
    />
  </Link>
);

const Book = () => (
  <div
    data-testid="highlight-libro-section"
    className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center"
  >
    {LIBRO.cover && (
      <Reveal className="lg:col-span-5">
        <Link
          to="/libro"
          aria-label={`Copertina di ${LIBRO.title}`}
          className="block rounded-3xl bg-[#F3EFEA] p-8 md:p-12"
        >
          <img
            data-testid="highlight-libro-cover"
            src={asset(LIBRO.cover)}
            width={LIBRO.coverSize?.width}
            height={LIBRO.coverSize?.height}
            alt={`Copertina di ${LIBRO.title}`}
            loading="lazy"
            className={`mx-auto h-auto w-full max-w-[300px] rounded-md ${frame}`}
            style={{ boxShadow: `10px 10px 0 ${LIBRO.coverShadowColor}` }}
          />
        </Link>
      </Reveal>
    )}
    <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
      <Eyebrow color="var(--site-text-blue)">Il Nostro Libro</Eyebrow>
      <h3 className="mt-6 font-serif italic text-5xl sm:text-6xl lg:text-7xl leading-[0.95] text-[#19191B]">
        {LIBRO.title}
      </h3>
      <p className="mt-5 font-mono text-xs uppercase tracking-[0.25em] font-bold text-[#19191B]">
        di {LIBRO.author}
      </p>
      <p className="mt-6 max-w-xl text-base md:text-lg text-[#5A5960] leading-relaxed">
        {LIBRO.teaser}
      </p>
      <More to="/libro" testid="highlight-libro" color="#009FE3">
        Scopri il libro
      </More>
    </Reveal>
  </div>
);

const Theatre = () => (
  <div
    data-testid="highlight-teatro-section"
    className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center"
  >
    {POSTERS.length > 0 && (
      <Reveal className="lg:col-span-6 lg:col-start-7 lg:order-2">
        <Link
          to="/teatro"
          aria-label="Locandine degli spettacoli"
          className="grid grid-cols-2 gap-4 md:gap-6 items-center rounded-3xl bg-[#F3EFEA] p-5 md:p-10"
        >
          {POSTERS.slice(0, 2).map((p) => (
            <img
              key={p.slug}
              data-testid={`highlight-teatro-poster-${p.slug}`}
              src={asset(p.image)}
              width={p.posterSize?.width}
              height={p.posterSize?.height}
              alt={`Locandina di ${p.title}`}
              loading="lazy"
              className={`h-auto w-full rounded-md ${frame}`}
              style={{
                backgroundColor: p.homePosterColor,
                boxShadow: `8px 8px 0 ${p.homePosterColor ?? p.color}`,
              }}
            />
          ))}
        </Link>
      </Reveal>
    )}
    <Reveal delay={0.1} className="lg:col-span-5 lg:order-1">
      <Eyebrow color="var(--site-text-orange)">Teatro</Eyebrow>
      <h3 className="mt-6 font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-4xl sm:text-5xl lg:text-6xl text-[#19191B]">
        Sul palco,{" "}
        <span className="font-serif italic font-normal text-[color:var(--site-text-orange)]">
          insieme.
        </span>
      </h3>
      <p className="mt-6 max-w-xl text-base md:text-lg text-[#5A5960] leading-relaxed">
        {TEATRO_TEASER}
      </p>
      <More to="/teatro" testid="highlight-teatro" color="#F39200">
        Scopri il teatro
      </More>
    </Reveal>
  </div>
);

export const Highlights = () => (
  <section
    data-testid="highlights-section"
    className="py-24 md:py-36 bg-white border-t border-[#E7E2DA]"
  >
    <div className="mx-auto max-w-[1400px] px-5 md:px-10">
      <Reveal>
        <Eyebrow color="#D60B52">I progetti della comunità</Eyebrow>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-6 font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-4xl sm:text-5xl lg:text-6xl max-w-3xl">
          Dall’impegno di tutti,{" "}
          <span className="font-serif italic font-normal text-[#D60B52]">
            pagine e sipari.
          </span>
        </h2>
      </Reveal>
      <div className="mt-16 md:mt-24 space-y-20 md:space-y-32">
        <Book />
        <div className="h-px bg-[#E7E2DA]" />
        <Theatre />
      </div>
    </div>
  </section>
);
