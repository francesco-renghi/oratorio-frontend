const WORDS = [
  "Grest",
  "Doposcuola",
  "Laboratori",
  "Sport",
  "Feste di paese",
  "Spazio Giovani",
  "Volontariato",
  "Cerbara",
];
const COLORS = ["#D60B52", "#009FE3", "#F39200"];

const Row = ({ hidden }) => (
  <div className="flex shrink-0 items-center" aria-hidden={hidden}>
    {WORDS.map((w, i) => (
      <span key={w} className="flex items-center">
        <span
          className={`px-6 md:px-10 font-display font-extrabold tracking-tight text-5xl md:text-8xl ${i % 2 ? "font-serif italic font-normal" : ""}`}
        >
          {w}
        </span>
        <svg viewBox="0 0 40 40" className="h-8 w-8 md:h-12 md:w-12 shrink-0">
          <path
            d="M6 20h24m-9-9 9 9-9 9"
            stroke={COLORS[i % 3]}
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    ))}
  </div>
);

export const Marquee = () => (
  <section
    aria-hidden="true"
    data-testid="editorial-marquee"
    className="relative overflow-hidden border-y-2 border-[#19191B] bg-[#F3EFEA] py-6 md:py-10 text-[#19191B]"
  >
    <div className="flex w-max animate-marquee">
      <Row />
      <Row hidden />
    </div>
  </section>
);
