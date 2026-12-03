import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Clock, MapPin } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { Zoomable } from "./Editorial";
import { EVENTS } from "@/data/events";

const SORTED = [...EVENTS].sort((a, b) => a.date.localeCompare(b.date));
const CATS = ["Tutti", "Ragazzi", "Famiglie", "Feste"];
const CATEGORY_COLORS = {
  Ragazzi: { color: "#009FE3", badgeText: "#FAF8F5" },
  Famiglie: { color: "#F39200", badgeText: "#FAF8F5" },
  Feste: { color: "#D60B52", badgeText: "#FAF8F5" },
};
const toDate = (date) => new Date(`${date}T00:00:00Z`);
const monthFmt = new Intl.DateTimeFormat("it-IT", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const dayFmt = new Intl.DateTimeFormat("it-IT", {
  weekday: "short",
  timeZone: "UTC",
});
const shortM = new Intl.DateTimeFormat("it-IT", {
  month: "short",
  timeZone: "UTC",
});
const fullDateFmt = new Intl.DateTimeFormat("it-IT", {
  dateStyle: "full",
  timeZone: "UTC",
});
const romeDateFmt = new Intl.DateTimeFormat("it-IT", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "Europe/Rome",
});

const dateInRome = (date) => {
  const parts = Object.fromEntries(
    romeDateFmt.formatToParts(date).map(({ type, value }) => [type, value]),
  );
  return `${parts.year}-${parts.month}-${parts.day}`;
};

const EventRow = ({ ev, i, isToday }) => {
  const d = toDate(ev.date);
  const { color, badgeText } = CATEGORY_COLORS[ev.category] ?? {
    color: "#19191B",
    badgeText: "#19191B",
  };
  return (
    <motion.article
      data-testid={`event-item-${ev.slug}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.7,
        delay: Math.min(i, 4) * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group grid grid-cols-[72px_minmax(0,1fr)] items-start gap-x-4 gap-y-6 border-b border-[#E7E2DA] px-2 py-6 transition-colors duration-500 hover:bg-white md:gap-x-8 md:px-4 md:py-7 ${
        ev.poster
          ? "md:grid-cols-[120px_minmax(0,1fr)_184px]"
          : "md:grid-cols-[120px_minmax(0,1fr)]"
      }`}
    >
      <div className="flex min-w-0 flex-col items-center gap-1 text-center">
        <time dateTime={ev.date} className="block max-w-full break-words">
          <span className="sr-only">{fullDateFmt.format(d)}</span>
          <span
            aria-hidden="true"
            className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A5960]"
          >
            {dayFmt.format(d)}
          </span>
          <span
            aria-hidden="true"
            className="block font-display text-5xl font-extrabold leading-none tracking-tighter md:text-7xl"
            style={{ color }}
          >
            {d.getUTCDate()}
          </span>
          <span
            aria-hidden="true"
            className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A5960]"
          >
            {shortM.format(d)}
          </span>
        </time>
        {isToday && (
          <span className="whitespace-nowrap rounded-full bg-[#F39200]/25 px-2 py-0.5 font-mono text-[11px] font-bold text-[#19191B]">
            Oggi
          </span>
        )}
      </div>
      <div className="min-w-0 space-y-3 break-words">
        <div className="space-y-2">
          <span
            className="inline-block rounded-full px-3 py-1 text-[11px] font-mono uppercase tracking-[0.15em] font-bold"
            style={{ backgroundColor: `${color}`, color: badgeText }}
          >
            {ev.category}
          </span>
          <h3 className="font-display text-2xl md:text-4xl font-extrabold tracking-tight transition-transform duration-500 group-hover:translate-x-2">
            {ev.title}
          </h3>
          {(ev.time || ev.place) && (
            <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-[#19191B]">
              {ev.time && (
                <span className="flex min-w-0 max-w-full items-start gap-1.5">
                  <Clock
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color }}
                  />
                  <span className="min-w-0">{ev.time}</span>
                </span>
              )}
              {ev.place && (
                <span className="flex min-w-0 max-w-full items-start gap-1.5">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color }}
                  />
                  <span className="min-w-0">{ev.place}</span>
                </span>
              )}
            </p>
          )}
        </div>
        {ev.description && (
          <p className="max-w-2xl text-[#5A5960]">{ev.description}</p>
        )}
        {ev.freeEntry && (
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#5A5960]">
            Ingresso libero
          </p>
        )}
      </div>
      {ev.poster && (
        <div className="col-span-2 mx-auto w-full max-w-[184px] pb-3 pr-3 md:col-span-1">
          <Zoomable
            src={ev.poster}
            width={ev.posterSize?.width}
            height={ev.posterSize?.height}
            loading="lazy"
            alt={ev.posterAlt || `Locandina di ${ev.title}`}
            color={color}
            shadowOffset={5}
            testid={`event-poster-${ev.slug}`}
          />
        </div>
      )}
    </motion.article>
  );
};

export const Events = () => {
  const [cat, setCat] = useState("Tutti");
  const [today, setToday] = useState(() => dateInRome(new Date()));

  useEffect(() => {
    let timer;
    const updateToday = () => {
      const now = new Date();
      setToday(dateInRome(now));
      timer = window.setTimeout(updateToday, 60_000 - (now.getTime() % 60_000));
    };
    updateToday();
    return () => window.clearTimeout(timer);
  }, []);

  const grouped = useMemo(() => {
    const list = SORTED.filter((e) => cat === "Tutti" || e.category === cat);
    return list.reduce((acc, e) => {
      const k = monthFmt.format(toDate(e.date));
      (acc[k] = acc[k] || []).push(e);
      return acc;
    }, {});
  }, [cat]);

  return (
    <section
      id="eventi"
      data-testid="events-section"
      className="py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <Reveal>
              <Eyebrow color="#F39200">Calendario</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-4xl sm:text-5xl lg:text-6xl">
                Cosa succede{" "}
                <span className="font-serif italic font-normal text-[#F39200]">
                  in oratorio.
                </span>
              </h2>
            </Reveal>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist">
            {CATS.map((c) => (
              <button
                key={c}
                data-testid={`events-filter-${c.toLowerCase()}`}
                onClick={() => setCat(c)}
                className={`rounded-full border-2 px-5 py-2 text-sm font-bold transition-colors duration-300 ${cat === c ? "bg-[#19191B] border-[#19191B] text-white" : "border-[#19191B] hover:bg-[#F3EFEA]"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-14" data-testid="events-list">
          {Object.keys(grouped).length === 0 && (
            <p className="text-[#5A5960]">Nessun evento in questa categoria.</p>
          )}
          {Object.entries(grouped).map(([month, list]) => (
            <div key={month} className="mb-12">
              <h3 className="sticky top-[var(--site-navbar-height)] z-10 bg-[#FAF8F5] py-3 font-mono text-xs uppercase tracking-[0.3em] font-bold text-[#19191B] border-b-2 border-[#19191B]">
                {month}
              </h3>
              {list.map((ev, i) => (
                <EventRow
                  key={ev.slug}
                  ev={ev}
                  i={i}
                  isToday={ev.date === today}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
