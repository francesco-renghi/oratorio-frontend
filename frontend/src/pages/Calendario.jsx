import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useHref, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  CalendarDays,
  CalendarPlus,
  ChevronDown,
  ChevronRight,
  Copy,
  History,
  MessageCircle,
  Share2,
} from "lucide-react";
import { toast } from "sonner";
import {
  EVENT_CATEGORIES,
  EventCategoryFilters,
  EventMetadata,
  EventRow,
  getEventColors,
} from "@/components/site/Events";
import {
  PageBackLink,
  PageHeading,
  PageReveal,
  controlFocus,
  outlineAction,
  pageContainer,
  pageTitle,
  pageTop,
} from "@/components/site/InternalPage";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EVENTS } from "@/data/events";
import { asset } from "@/lib/content";
import { thumbImage } from "@/lib/thumbs.mjs";
import { usePageMeta } from "@/lib/meta";
import { isPlainClick, sectionPath } from "@/lib/nav";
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
  {
    value: "in-programma",
    label: "In programma",
    icon: CalendarDays,
    empty: "Nessun evento in programma.",
  },
  {
    value: "passati",
    label: "Passati",
    icon: History,
    empty: "Nessun evento passato.",
  },
];
const tabClass =
  "relative min-h-11 gap-2 rounded-full px-3 py-2 font-bold transition-colors duration-200 hover:text-[#19191B] data-[state=active]:bg-transparent data-[state=active]:text-[#19191B] data-[state=active]:shadow-none motion-reduce:transition-none sm:px-4";
const calendarPrimaryClass = `inline-flex min-h-12 w-full items-center justify-between gap-3 rounded-full bg-[#D60B52] py-2 pl-5 pr-2 text-left font-bold leading-tight text-white transition-colors duration-300 hover:bg-[#B50944] motion-reduce:transition-none sm:w-auto ${controlFocus}`;
const shareButtonClass = `inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#19191B] px-5 py-2 font-bold transition-colors duration-300 hover:border-[#009FE3] hover:bg-[#009FE3] data-[state=open]:bg-[#F3EFEA] motion-reduce:transition-none sm:w-auto ${controlFocus}`;
const shareItemClass =
  "min-h-11 cursor-pointer gap-3 rounded-xl px-3 font-semibold focus:bg-[#F3EFEA] focus:text-[#19191B] motion-reduce:transition-none";

const CalendarDownload = ({ events, filename, className = "", children }) => (
  <button
    type="button"
    className={`${calendarPrimaryClass} ${className}`}
    onClick={() => downloadEventCalendar(events, filename)}
  >
    {children}
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-[#D60B52]">
      <CalendarPlus aria-hidden="true" className="h-4 w-4" />
    </span>
  </button>
);

const AgendaRow = ({ event, today }) => {
  const [pressed, setPressed] = useState(false);
  const { key, search } = useLocation();
  const navigate = useNavigate();
  const path = eventPath(event.slug);
  const href = useHref(path);
  const date = toEventDate(event.date);
  const { color } = getEventColors(event.category);

  const openEvent = (click) => {
    if (!isPlainClick(click)) return;
    click.preventDefault();
    const openMonths = Array.from(
      document.querySelectorAll("details[data-agenda-month][open]"),
      (month) => month.dataset.agendaMonth,
    );
    const agenda = { key, search, openMonths, scrollY: window.scrollY, rowId: click.currentTarget.id };
    navigate(path, { state: { agenda } });
  };

  return (
    <a
      id={`agenda-${event.slug}`}
      href={href}
      onClick={openEvent}
      data-testid={`agenda-event-${event.slug}`}
      data-pressed={pressed || undefined}
      onPointerDown={(pointer) => {
        if (pointer.pointerType === "touch") setPressed(true);
      }}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      className={`group/agenda grid min-h-20 items-center gap-x-1.5 rounded-lg px-1 py-2.5 transition-colors duration-200 [-webkit-tap-highlight-color:rgba(25,25,27,0.08)] hover:bg-white focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#19191B] active:bg-[#F3EFEA] data-[pressed=true]:bg-[#F3EFEA] motion-reduce:transition-none min-[375px]:gap-x-2.5 sm:gap-x-4 sm:px-2 ${
        event.poster
          ? "grid-cols-[auto_minmax(0,1fr)_auto_auto]"
          : "grid-cols-[auto_minmax(0,1fr)_auto]"
      }`}
    >
      <time
        dateTime={event.date}
        className="grid min-h-14 w-14 place-content-center gap-0.5 rounded-lg text-center sm:min-h-16 sm:w-16"
        style={{ backgroundColor: `${color}1A` }}
      >
        <span className="sr-only">{formatEventDate(event.date)}</span>
        <span
          aria-hidden="true"
          className="font-display text-2xl font-extrabold leading-none sm:text-3xl"
        >
          {date.getUTCDate()}
        </span>
        <span
          aria-hidden="true"
          className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#5A5960]"
        >
          {formatEventWeekday(date)}
        </span>
      </time>
      <div className="min-w-0 space-y-1 [overflow-wrap:anywhere]">
        <h3 className="font-display text-lg font-extrabold leading-snug tracking-tight underline-offset-2 group-focus-visible/agenda:underline [@media(hover:hover)]:group-hover/agenda:underline motion-safe:transition-transform motion-safe:duration-200 motion-safe:[@media(hover:hover)]:group-hover/agenda:translate-x-1 sm:text-xl">
          {event.title}
        </h3>
        <span className="sr-only">{event.category}</span>
        <EventMetadata
          ev={event}
          color={color}
          isToday={event.date === today}
          agenda
        />
      </div>
      {event.poster && (
        <img
          {...thumbImage(event.poster, "poster", asset)}
          sizes="(min-width: 640px) 56px, 44px"
          alt=""
          loading="lazy"
          decoding="async"
          className="aspect-[3/4] w-11 rounded-md border border-[#E7E2DA] object-cover sm:w-14"
        />
      )}
      <ChevronRight
        aria-hidden="true"
        focusable="false"
        className="size-3 text-[#5A5960] sm:size-4"
      />
    </a>
  );
};

const Agenda = ({ events, today, emptyMessage, reducedMotion, expandable = false }) => (
  <div
    className={`motion-safe:animate-[calendar-list-fade_180ms_ease-out_both] ${expandable ? "space-y-2" : "space-y-7"}`}
    data-testid="events-list"
  >
    {events.length === 0 && <p className="text-[#5A5960]">{emptyMessage}</p>}
    {Object.entries(groupEventsByMonth(events)).map(
      ([month, appointments], index) => {
        const rows = (
          <ul className="divide-y divide-[#E7E2DA]">
            {appointments.map((event, position) => (
              <motion.li
                key={event.slug}
                initial={reducedMotion ? false : { opacity: 0.55, y: 8 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.32, delay: Math.min(position, 4) * 0.045, ease: "easeOut" }}
                className="focus-within:!transform-none focus-within:!opacity-100 motion-reduce:!transform-none motion-reduce:!opacity-100"
              >
                <AgendaRow event={event} today={today} />
              </motion.li>
            ))}
          </ul>
        );

        return expandable ? (
          <details
            key={month}
            data-agenda-month={month}
            open={index === 0}
            className="group rounded-lg border border-[#E7E2DA]"
          >
            <summary
              className={`min-h-11 cursor-pointer list-none rounded-lg bg-[#F3EFEA] px-3 py-3 transition-colors hover:bg-[#E7E2DA] group-open:rounded-b-none motion-reduce:transition-none [&::-webkit-details-marker]:hidden ${controlFocus}`}
            >
              <h2 className="flex items-center justify-between gap-3 font-mono text-xs font-bold uppercase tracking-[0.25em]">
                {month}
                <ChevronDown
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                />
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
      },
    )}
  </div>
);

export const Calendario = () => {
  const [params, setParams] = useSearchParams();
  const selectedCategory = params.get("categoria")?.toLowerCase();
  const category = EVENT_CATEGORIES.find((name) => name.toLowerCase() === selectedCategory) ?? "Tutti";
  const selectedYear = params.get("anno");
  const today = useTodayInRome();
  const reducedMotion = useReducedMotion();
  const active = params.get("vista") === "passati" ? "passati" : "in-programma";
  const archivedByYear = new Map();
  for (const event of pastEvents(today)) {
    const year = event.date.slice(0, 4);
    if (!archivedByYear.has(year)) archivedByYear.set(year, []);
    archivedByYear.get(year).push(event);
  }
  const years = [...archivedByYear.keys()];
  const year = archivedByYear.has(selectedYear) ? selectedYear : years[0];
  const inArchive = active === "passati";
  const events = inArchive ? (archivedByYear.get(year) ?? []) : upcomingEvents(today);
  const visibleEvents = filterEventsByCategory(events, category);

  const updateFilter = (name, value) => {
    if (params.get(name) === value) return;
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: name !== "vista" });
  };
  usePageMeta(
    "Calendario degli eventi",
    "Gli appuntamenti dell’Oratorio PerDiQua a Cerbara: feste, incontri e attività per bambini, ragazzi e famiglie.",
  );

  return (
    <section
      className="mx-auto w-full max-w-[1040px] px-5 pb-24 pt-[calc(var(--site-navbar-row-height)+0.75rem)] md:px-10 md:pb-36 md:pt-28"
      data-testid="calendar-page"
    >
      <div className="space-y-3 md:space-y-4">
        <PageBackLink to={sectionPath("eventi")}>
          Eventi in home
        </PageBackLink>
        <PageHeading>
          Calendario{" "}
          <span className="font-serif italic font-normal text-[color:var(--site-text-orange)]">
            degli eventi.
          </span>
        </PageHeading>
      </div>
      <Tabs
        className="mt-5 [overflow-anchor:none] md:mt-6"
        value={active}
        onValueChange={(value) =>
          updateFilter("vista", value === "passati" ? value : null)
        }
      >
        <PageReveal
          y={8}
          delay={0.05}
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 focus-within:!transform-none focus-within:!opacity-100 sm:justify-start"
        >
          <TabsList
            aria-label="Vista del calendario"
            className="relative inline-grid h-auto grid-cols-2 rounded-full bg-[#F3EFEA] text-[#5A5960]"
          >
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
          <EventCategoryFilters
            category={category}
            count={visibleEvents.length}
            context={inArchive ? `Archivio ${year ?? ""}`.trim() : "In programma"}
            onChange={(name) => updateFilter("categoria", name === "Tutti" ? null : name.toLowerCase())}
            compact
          />
        </PageReveal>
        {views.map(({ value, empty }) => {
          const archive = value === "passati";
          return (
            <TabsContent key={value} value={value} className="mt-3 md:mt-4">
              {archive && years.length > 0 && (
                <label className="mb-4 inline-flex items-center gap-2 text-sm font-bold text-[#5A5960]">
                  Anno
                  <select
                    value={year}
                    onChange={(event) => updateFilter("anno", event.target.value)}
                    className={`min-h-11 cursor-pointer rounded-full border border-[#E7E2DA] bg-white px-3 text-base font-semibold text-[#19191B] ${controlFocus}`}
                  >
                    {years.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <Agenda
                key={archive ? `${year}-${category}` : category}
                today={today}
                events={visibleEvents}
                reducedMotion={reducedMotion}
                emptyMessage={
                  events.length ? "Nessun evento in questa categoria." : empty
                }
                expandable={archive}
              />
              {!archive && visibleEvents.length > 0 && (
                <PageReveal
                  y={8}
                  className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 focus-within:!transform-none focus-within:!opacity-100"
                >
                  <button
                    type="button"
                    aria-describedby="calendar-save-description"
                    className={`${outlineAction} ${controlFocus} px-4 text-sm`}
                    onClick={() =>
                      downloadEventCalendar(
                        visibleEvents,
                        "perdiqua-eventi-in-programma.ics",
                      )
                    }
                  >
                    <CalendarPlus
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0"
                    />
                    Salva gli eventi in calendario
                  </button>
                  <p
                    id="calendar-save-description"
                    className="text-sm text-[#5A5960]"
                  >
                    {category === "Tutti"
                      ? "Aggiunge tutti gli appuntamenti in programma."
                      : "Aggiunge gli appuntamenti della categoria selezionata."}
                  </p>
                </PageReveal>
              )}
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
  field.className =
    "pointer-events-none fixed left-0 top-0 h-px w-px text-base opacity-0";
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
  const date = formatEventDate(event.date);
  const text = `${event.title}\n${date}`;
  const whatsappText = [
    `🎉 ${event.title}`,
    `📅 ${date}`,
    event.time && `⏰ ${event.time}`,
    event.place && `📍 ${event.place}`,
    `🔗 Vedi i dettagli dell’evento: ${url}`,
  ]
    .filter(Boolean)
    .join("\n");
  const share = { title: event.title, text, url };
  const canShare =
    typeof navigator.share === "function" &&
    (typeof navigator.canShare !== "function" || navigator.canShare(share));

  const shareEvent = async () => {
    try {
      await navigator.share(share);
    } catch (error) {
      if (error?.name !== "AbortError")
        toast.error("Condivisione non riuscita.");
    }
  };

  const copyLink = async () => {
    if (await copyText(url)) {
      toast.success("Link copiato", { duration: 1800 });
    } else {
      toast.error("Impossibile copiare il link negli appunti.");
    }
  };

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <button type="button" className={shareButtonClass}>
          <Share2 aria-hidden="true" className="h-4 w-4" /> Condividi
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={8}
        collisionPadding={16}
        aria-label="Condividi questo evento"
        className="w-56 rounded-2xl border-[#E7E2DA] bg-white p-1.5 text-[#19191B] motion-reduce:!animate-none"
      >
        {canShare && (
          <DropdownMenuItem onSelect={shareEvent} className={shareItemClass}>
            <Share2 aria-hidden="true" /> Condividi tramite…
          </DropdownMenuItem>
        )}
        <DropdownMenuItem asChild className={shareItemClass}>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(whatsappText)}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle aria-hidden="true" /> WhatsApp
          </a>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={copyLink} className={shareItemClass}>
          <Copy aria-hidden="true" /> Copia link
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export const EventDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const agenda = state?.agenda;
  const today = useTodayInRome();
  const event = EVENTS.find((item) => item.slug === slug);
  const isPast = Boolean(event && event.date < today);
  usePageMeta(
    event ? event.title : "Evento non trovato",
    event?.description || undefined,
  );

  return (
    <section
      className={`${pageContainer} ${pageTop} pb-24 md:pb-36`}
      data-testid="event-detail"
    >
      <PageBackLink
        to={agenda ? CALENDAR_PATH + agenda.search : isPast ? PAST_EVENTS_PATH : CALENDAR_PATH}
        onClick={(click) => {
          if (!agenda || !isPlainClick(click)) return;
          click.preventDefault();
          navigate(-1);
        }}
      >
        Calendario
      </PageBackLink>
      {event ? (
        <PageReveal key={event.slug} y={16}>
          <EventRow ev={event} isToday={event.date === today} detail>
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              {!isPast && (
                <CalendarDownload
                  events={[event]}
                  filename={`${event.slug}.ics`}
                >
                  Aggiungi al calendario
                </CalendarDownload>
              )}
              <EventSharing event={event} />
            </div>
          </EventRow>
        </PageReveal>
      ) : (
        <h1 className={`mt-6 ${pageTitle}`}>Evento non trovato</h1>
      )}
    </section>
  );
};
