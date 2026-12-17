import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Clock, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal, Eyebrow } from "./Reveal";
import { Zoomable } from "./Editorial";
import { controlFocus, pageLead, pageTitle } from "./InternalPage";
import {
  CALENDAR_PATH,
  eventPath,
  filterEventsByCategory,
  formatEventDate,
  formatEventWeekday,
  groupEventsByMonth,
  toEventDate,
  upcomingEvents,
  useTodayInRome,
} from "@/lib/events";

export const EVENT_CATEGORIES = ["Tutti", "Ragazzi", "Famiglie", "Feste"];
const CATEGORY_COLORS = {
  Ragazzi: { color: "#009FE3", dateText: "var(--site-text-blue)", badgeText: "#19191B" },
  Famiglie: { color: "#F39200", dateText: "var(--site-text-orange)", badgeText: "#19191B" },
  Feste: { color: "#D60B52", badgeText: "#FAF8F5" },
};
export const getEventColors = (category) => CATEGORY_COLORS[category] ?? {
  color: "#19191B",
  badgeText: "#19191B",
};

const shortM = new Intl.DateTimeFormat("it-IT", {
  month: "short",
  timeZone: "UTC",
});

const TodayBadge = () => (
  <span className="whitespace-nowrap rounded-full bg-[#F39200]/25 px-2 py-0.5 font-mono text-[11px] font-bold text-[#19191B]">
    Oggi
  </span>
);

export const EventMetadata = ({ ev, color, isToday = false, agenda = false }) =>
  (isToday || ev.time || ev.place) && (
    <p className={`flex flex-wrap gap-y-1 text-sm text-[#19191B] ${agenda ? "font-medium" : "font-semibold"} ${
      isToday ? "items-center gap-x-3" : "gap-x-4"
    }`}>
      {isToday && <TodayBadge />}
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
        <span className={`flex min-w-0 max-w-full items-start gap-1.5 ${agenda ? "basis-full sm:basis-auto" : ""}`}>
          <MapPin
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0"
            style={{ color }}
          />
          <span className="min-w-0">{ev.place}</span>
        </span>
      )}
    </p>
  );

export const EventCategoryFilters = ({ category, onChange, count, context, compact = false }) => (
  <div className={`flex flex-wrap ${compact ? "w-full justify-center gap-1.5 sm:w-auto sm:justify-start" : "gap-2"}`} role="group" aria-label="Categorie degli eventi">
    {EVENT_CATEGORIES.map((name) => {
      const selected = category === name;
      const { color, badgeText } = getEventColors(name);
      return (
        <button
          key={name}
          type="button"
          aria-pressed={selected}
          data-testid={`events-filter-${name.toLowerCase()}`}
          onClick={() => onChange(name)}
          className={`rounded-full text-sm font-bold transition-colors duration-300 hover:bg-[#F3EFEA] ${
            compact ? `min-h-11 min-w-11 border border-[#D3CDC5] px-2.5 py-1.5 motion-reduce:transition-none ${controlFocus}` : "min-h-11 border-2 border-[#19191B] px-5 py-2"
          }`}
          style={selected ? {
            backgroundColor: compact ? "#19191B" : color,
            borderColor: compact ? "#19191B" : color,
            color: compact || name === "Tutti" ? "#FFFFFF" : badgeText,
          } : undefined}
        >
          {name}
        </button>
      );
    })}
    <p className="sr-only" role="status" aria-atomic="true">
      {`${context ? `${context}. ` : ""}Categoria ${category}, ${count} ${count === 1 ? "evento" : "eventi"}.`}
    </p>
  </div>
);

export const EventRow = ({ ev, i = 0, isToday, detail, children }) => {
  const reducedMotion = useReducedMotion();
  const d = toEventDate(ev.date);
  const Heading = detail ? "h1" : "h4";
  const Article = detail ? "article" : motion.article;
  const { color, dateText = color, badgeText } = getEventColors(ev.category);
  const entryLabel = ev.freeEntry ? "Ingresso libero" : ev.entryLabel;
  const date = (
    <div className={detail
      ? "flex min-w-0 flex-wrap items-center gap-2"
      : "flex min-w-0 flex-col items-center gap-1 text-center"}>
      <time
        dateTime={ev.date}
        className={detail
          ? "flex w-fit max-w-full flex-wrap items-baseline gap-x-2 gap-y-1 rounded-lg px-3 py-2"
          : "block max-w-full break-words"}
        style={detail ? { backgroundColor: `${color}1A` } : undefined}
      >
        <span className="sr-only">{formatEventDate(ev.date)}</span>
        <span
          aria-hidden="true"
          className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A5960]"
        >
          {formatEventWeekday(d)}
        </span>
        <span
          aria-hidden="true"
          className={detail
            ? "block font-display text-3xl font-extrabold leading-none tracking-tighter"
            : "block font-display text-5xl font-extrabold leading-none tracking-tighter md:text-7xl"}
          style={detail ? undefined : { color: dateText }}
        >
          {d.getUTCDate()}
        </span>
        <span
          aria-hidden="true"
          className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A5960]"
        >
          {shortM.format(d)}{detail && <span className="ml-1">{d.getUTCFullYear()}</span>}
        </span>
      </time>
      {isToday && <TodayBadge />}
    </div>
  );
  return (
    <Article
      data-testid={`event-item-${ev.slug}`}
      {...(!detail && !reducedMotion && {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.1 },
        transition: { duration: 0.7, delay: Math.min(i, 4) * 0.06, ease: [0.16, 1, 0.3, 1] },
      })}
      className={detail
        ? "mt-5 grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
        : `group grid grid-cols-[72px_minmax(0,1fr)] items-start gap-x-4 gap-y-6 border-b border-[#E7E2DA] px-2 py-6 transition-colors duration-500 hover:bg-white md:gap-x-8 md:px-4 md:py-7 ${
          ev.poster ? "md:grid-cols-[120px_minmax(0,1fr)_184px]" : "md:grid-cols-[120px_minmax(0,1fr)]"
        }`}
    >
      {!detail && date}
      <div className={detail
        ? `min-w-0 space-y-5 break-words ${ev.poster ? "lg:col-span-7" : "lg:col-span-9"}`
        : "min-w-0 space-y-3 break-words"}>
        <div className={detail ? "space-y-4" : "space-y-2"}>
          <span
            className="inline-block rounded-full px-3 py-1 text-[11px] font-mono uppercase tracking-[0.15em] font-bold"
            style={{ backgroundColor: color, color: badgeText }}
          >
            {ev.category}
          </span>
          <Heading
            className={detail ? pageTitle
              : "font-display font-extrabold tracking-tight text-2xl md:text-4xl transition-transform duration-500 group-hover:translate-x-2"}
          >
            {detail ? ev.title : (
              <Link to={eventPath(ev.slug)} className="underline-offset-4 hover:underline focus-visible:underline">
                {ev.title}{" "}
                <ArrowUpRight aria-hidden="true" className="inline-block h-4 w-4 align-baseline text-[#5A5960]" />
              </Link>
            )}
          </Heading>
          {detail && date}
          <EventMetadata ev={ev} color={color} />
        </div>
        {ev.description && (
          <p className={detail ? pageLead : "max-w-2xl text-[#5A5960]"}>{ev.description}</p>
        )}
        {entryLabel && (
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#5A5960]">
            {entryLabel}
          </p>
        )}
        {ev.bookingWhatsApp && (
          <p>
            Informazioni e prenotazioni{" "}
            <a
              href={`https://wa.me/${ev.bookingWhatsApp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-block rounded-sm font-bold text-[color:var(--site-text-blue)] underline underline-offset-4 hover:text-[#19191B] ${controlFocus}`}
            >
              WhatsApp {ev.bookingWhatsApp}
            </a>
          </p>
        )}
        {children}
      </div>
      {ev.poster && (
        <div className={detail
          ? "mx-auto w-full max-w-[332px] pr-3 lg:col-span-5"
          : "col-span-2 mx-auto w-full max-w-[184px] pb-3 pr-3 md:col-span-1"}>
          <Zoomable
            internal={detail}
            src={ev.poster}
            thumb={detail ? undefined : "poster"}
            sizes="184px"
            width={ev.posterSize?.width}
            height={ev.posterSize?.height}
            loading="lazy"
            alt={ev.posterAlt || `Locandina di ${ev.title}`}
            color={color}
            shadowOffset={detail ? 12 : 5}
            testid={`event-poster-${ev.slug}`}
          />
        </div>
      )}
    </Article>
  );
};

const EventList = ({ events, today, emptyMessage }) => {
  const grouped = groupEventsByMonth(events);

  return (
    <div className="space-y-12" data-testid="events-list">
      {events.length === 0 && <p className="text-[#5A5960]">{emptyMessage}</p>}
      {Object.entries(grouped).map(([month, list]) => (
        <div key={month}>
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
  );
};

export const Events = () => {
  const [cat, setCat] = useState("Tutti");
  const today = useTodayInRome();
  const scheduled = upcomingEvents(today);
  const filtered = filterEventsByCategory(scheduled, cat);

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
              <Eyebrow color="#F39200" textColor="var(--site-text-orange)">Calendario</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-4xl sm:text-5xl lg:text-6xl">
                Cosa succede{" "}
                <span className="font-serif italic font-normal text-[color:var(--site-text-orange)]">
                  in oratorio.
                </span>
              </h2>
            </Reveal>
          </div>
          <EventCategoryFilters category={cat} onChange={setCat} count={filtered.length} />
        </div>
        <div className="mt-14">
          <EventList
            events={filtered}
            today={today}
            emptyMessage={scheduled.length ? "Nessun evento in questa categoria." : "Nessun evento in programma."}
          />
        </div>
        <div className="mt-8">
          <Link
            to={CALENDAR_PATH}
            className="inline-flex items-center gap-2 rounded-full bg-[#19191B] px-5 py-3 text-sm font-bold text-white hover:bg-[#D60B52] transition-colors"
          >
            Vedi il calendario completo <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
