import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { CalendarDays, CalendarPlus, ChevronDown, Copy, History, MessageCircle, Share2 } from "lucide-react";
import { toast } from "sonner";
import {
  EventCategoryFilters,
  EventMetadata,
  EventRow,
  getEventColors,
} from "@/components/site/Events";
import { PageBackLink, PageHeading, PageReveal, controlFocus, pageContainer, pageTitle, pageTop } from "@/components/site/InternalPage";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EVENTS } from "@/data/events";
import { asset } from "@/lib/content";
import { downloadEventCalendar } from "@/lib/event-calendar.mjs";
import { publicEventUrl } from "@/lib/event-links.mjs";
import {
  CALENDAR_PATH,
  PAST_EVENTS_PATH,
  eventPath,
  filterEventsByCategory,
  formatEventDate,
  formatEventWeekday,
  groupEventsByMonth,
  pastEvents,
  toEventDate,
  upcomingEvents,
  useTodayInRome,
} from "@/lib/events";

const views = [
  { value: "in-programma", label: "In programma", icon: CalendarDays, empty: "Nessun evento in programma." },
  { value: "passati", label: "Passati", icon: History, empty: "Nessun evento passato." },
];
const tabClass = "relative min-h-11 gap-2 rounded-full px-3 py-2 font-bold transition-colors duration-200 hover:text-[#19191B] data-[state=active]:bg-transparent data-[state=active]:text-[#19191B] data-[state=active]:shadow-none motion-reduce:transition-none sm:px-4";
const outlineButtonClass = `min-h-11 items-center gap-2 rounded-full border-2 border-[#19191B] px-4 py-2 text-sm font-bold transition-colors hover:bg-[#F3EFEA] motion-reduce:transition-none ${controlFocus}`;

const CalendarDownload = ({ events, filename, className = "", children }) => (
  <button
    type="button"
    className={`inline-flex text-left ${outlineButtonClass} ${className}`}
    onClick={() => downloadEventCalendar(events, filename)}
  >
    <CalendarPlus aria-hidden="true" className="h-4 w-4 shrink-0" />
    {children}
  </button>
);

const AgendaRow = ({ event, today }) => {
  const [pressed, setPressed] = useState(false);
  const date = toEventDate(event.date);
  const { color } = getEventColors(event.category);

  return (
    <Link
      to={eventPath(event.slug)}
      data-testid={`agenda-event-${event.slug}`}
      data-pressed={pressed || undefined}
      onPointerDown={(pointer) => {
        if (pointer.pointerType === "touch") setPressed(true);
      }}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      className={`grid min-h-20 items-center gap-2.5 rounded-lg px-1 py-2.5 transition-colors duration-200 [-webkit-tap-highlight-color:rgba(25,25,27,0.08)] hover:bg-white focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#19191B] active:bg-[#F3EFEA] data-[pressed=true]:bg-[#F3EFEA] motion-reduce:transition-none sm:gap-4 sm:px-2 ${
        event.poster ? "grid-cols-[auto_minmax(0,1fr)_auto]" : "grid-cols-[auto_minmax(0,1fr)]"
      }`}
    >
      <time
        dateTime={event.date}
        className="grid min-h-14 w-14 place-content-center gap-0.5 rounded-lg text-center sm:min-h-16 sm:w-16"
        style={{ backgroundColor: `${color}1A` }}
      >
        <span className="sr-only">{formatEventDate(event.date)}</span>
        <span aria-hidden="true" className="font-display text-2xl font-extrabold leading-none sm:text-3xl">
          {date.getUTCDate()}
        </span>
        <span aria-hidden="true" className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#5A5960]">
          {formatEventWeekday(date)}
        </span>
      </time>
      <div className="min-w-0 space-y-1 [overflow-wrap:anywhere]">
        <h3 className="font-display text-lg font-extrabold leading-snug tracking-tight sm:text-xl">
          {event.title}
        </h3>
        <span className="sr-only">{event.category}</span>
        <EventMetadata ev={event} color={color} isToday={event.date === today} />
      </div>
      {event.poster && (
        <img
          src={asset(event.poster)}
          alt=""
          loading="lazy"
          decoding="async"
          className="aspect-[3/4] w-11 rounded-md border border-[#E7E2DA] object-cover sm:w-14"
        />
      )}
    </Link>
  );
};

const Agenda = ({ events, today, emptyMessage, expandable = false }) => (
  <div
    className={`motion-safe:animate-[calendar-list-fade_180ms_ease-out_both] ${expandable ? "space-y-2" : "space-y-7"}`}
    data-testid="events-list"
  >
    {events.length === 0 && <p className="text-[#5A5960]">{emptyMessage}</p>}
    {Object.entries(groupEventsByMonth(events)).map(([month, appointments], index) => {
      const rows = (
        <ul className="divide-y divide-[#E7E2DA]">
          {appointments.map((event) => (
            <li key={event.slug}>
              <AgendaRow event={event} today={today} />
            </li>
          ))}
        </ul>
      );

      return expandable ? (
        <details key={month} open={index === 0} className="group rounded-lg border border-[#E7E2DA]">
          <summary className={`min-h-11 cursor-pointer list-none rounded-lg bg-[#F3EFEA] px-3 py-3 transition-colors hover:bg-[#E7E2DA] group-open:rounded-b-none motion-reduce:transition-none [&::-webkit-details-marker]:hidden ${controlFocus}`}>
            <h2 className="flex items-center justify-between gap-3 font-mono text-xs font-bold uppercase tracking-[0.25em]">
              {month}
              <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
            </h2>
          </summary>
          {rows}
        </details>
      ) : (
        <div key={month} className="border-b border-[#E7E2DA]">
          <h2 className="sticky top-[var(--site-navbar-height)] z-10 border-b border-[#E7E2DA] bg-[#FAF8F5] py-2 font-mono text-xs font-bold uppercase tracking-[0.25em]">
            {month}
          </h2>
          {rows}
        </div>
      );
    })}
  </div>
);

export const Calendario = () => {
  const [params, setParams] = useSearchParams();
  const [category, setCategory] = useState("Tutti");
  const [selectedYear, setSelectedYear] = useState(null);
  const today = useTodayInRome();
  const active = params.get("vista") === "passati" ? "passati" : "in-programma";
  const archivedByYear = new Map();
  for (const event of pastEvents(today)) {
    const year = event.date.slice(0, 4);
    if (!archivedByYear.has(year)) archivedByYear.set(year, []);
    archivedByYear.get(year).push(event);
  }
  const years = [...archivedByYear.keys()];
  const year = archivedByYear.has(selectedYear) ? selectedYear : years[0];

  return (
    <section className={`mx-auto w-full max-w-[1040px] px-5 pb-24 md:px-10 md:pb-36 ${pageTop}`} data-testid="calendar-page">
      <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-end lg:justify-between">
        <PageHeading eyebrow="Calendario" color="#F39200">
          Calendario <span className="font-serif italic font-normal text-[#F39200]">degli eventi.</span>
        </PageHeading>
        <PageBackLink
          to="/"
          state={{ scrollTo: "eventi" }}
          className="underline"
        >
          Torna agli eventi in homepage
        </PageBackLink>
      </div>
      <Tabs
        className="mt-8 [overflow-anchor:none]"
        value={active}
        onValueChange={(value) => setParams(value === "passati" ? { vista: value } : {})}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <TabsList aria-label="Vista del calendario" className="relative inline-grid h-auto grid-cols-2 rounded-full bg-[#F3EFEA] text-[#5A5960]">
            <span
              aria-hidden="true"
              data-testid="calendar-tab-indicator"
              className={`pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-white shadow-sm transition-transform duration-200 ease-out motion-reduce:transition-none ${
                active === "passati" ? "translate-x-full" : "translate-x-0"
              }`}
            />
            {views.map(({ value, label, icon: Icon }) => (
              <TabsTrigger key={value} value={value} className={tabClass}>
                <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
          <EventCategoryFilters category={category} onChange={setCategory} compact />
        </div>
        {views.map(({ value, empty }) => {
          const archive = value === "passati";
          const events = archive ? (archivedByYear.get(year) ?? []) : upcomingEvents(today);
          return (
            <TabsContent key={value} value={value} className="mt-7">
              {!archive && events.length > 0 && (
                <CalendarDownload
                  events={events}
                  filename="perdiqua-eventi-in-programma.ics"
                  className="mb-4"
                >
                  Aggiungi tutti gli eventi in programma
                </CalendarDownload>
              )}
              {archive && years.length > 0 && (
                <label className="mb-4 inline-flex items-center gap-2 text-sm font-bold text-[#5A5960]">
                  Anno
                  <select
                    value={year}
                    onChange={(event) => setSelectedYear(event.target.value)}
                    className={`min-h-11 cursor-pointer rounded-full border border-[#E7E2DA] bg-white px-3 text-base font-semibold text-[#19191B] ${controlFocus}`}
                  >
                    {years.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                </label>
              )}
              <Agenda
                key={archive ? `${year}-${category}` : category}
                today={today}
                events={filterEventsByCategory(events, category)}
                emptyMessage={events.length ? "Nessun evento in questa categoria." : empty}
                expandable={archive}
              />
            </TabsContent>
          );
        })}
      </Tabs>
    </section>
  );
};

const copyText = async (text) => {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Some browsers restrict Clipboard API writes even when the API is present.
    }
  }

  const previousFocus = document.activeElement;
  const field = document.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.tabIndex = -1;
  field.className = "pointer-events-none fixed left-0 top-0 h-px w-px text-base opacity-0";
  document.body.append(field);
  try {
    field.focus({ preventScroll: true });
    field.select();
    field.setSelectionRange(0, text.length);
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus?.({ preventScroll: true });
  }
};

const EventSharing = ({ event }) => {
  const url = publicEventUrl(event.slug);
  const text = `${event.title}\n${formatEventDate(event.date)}`;
  const share = { title: event.title, text, url };
  const canShare = typeof navigator.share === "function" &&
    (typeof navigator.canShare !== "function" || navigator.canShare(share));

  const shareEvent = async () => {
    try {
      await navigator.share(share);
    } catch (error) {
      if (error?.name !== "AbortError") toast.error("Condivisione non riuscita.");
    }
  };

  const copyLink = async () => {
    if (await copyText(url)) {
      toast.success("Link copiato");
    } else {
      toast.error("Impossibile copiare il link negli appunti.");
    }
  };

  return (
    <div className="flex flex-wrap gap-2 pt-2" role="group" aria-label="Condividi questo evento">
      {canShare && (
        <button type="button" className={`event-native-share ${outlineButtonClass}`} onClick={shareEvent}>
          <Share2 aria-hidden="true" className="h-4 w-4" /> Condividi
        </button>
      )}
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`}
        target="_blank"
        rel="noreferrer"
        className={`inline-flex ${outlineButtonClass}`}
      >
        <MessageCircle aria-hidden="true" className="h-4 w-4" /> WhatsApp
      </a>
      <button type="button" className={`inline-flex ${outlineButtonClass}`} onClick={copyLink}>
        <Copy aria-hidden="true" className="h-4 w-4" /> Copia link
      </button>
    </div>
  );
};

export const EventDetail = () => {
  const { slug } = useParams();
  const today = useTodayInRome();
  const event = EVENTS.find((item) => item.slug === slug);

  return (
    <section className={`${pageContainer} ${pageTop} pb-24 md:pb-36`} data-testid="event-detail">
      <PageBackLink
        to={event && event.date < today ? PAST_EVENTS_PATH : CALENDAR_PATH}
      >
        Calendario
      </PageBackLink>
      {event ? (
        <PageReveal key={event.slug} y={16}>
          <EventRow ev={event} isToday={event.date === today} detail>
            <CalendarDownload events={[event]} filename={`${event.slug}.ics`} className="w-fit">
              Aggiungi al calendario
            </CalendarDownload>
            <EventSharing event={event} />
          </EventRow>
        </PageReveal>
      ) : (
        <h1 className={`mt-6 ${pageTitle}`}>Evento non trovato</h1>
      )}
    </section>
  );
};
