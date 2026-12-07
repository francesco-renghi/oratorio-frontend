import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowRight, CalendarCheck, CalendarDays, Check, ChevronLeft, ChevronRight, ChevronUp,
  CircleMinus, Clock, LockKeyhole, Plus, Zap,
} from "lucide-react";
import { Dialog, DialogTitle } from "@/components/ui/dialog";
import { CAMPINO_PREVIEW_RANGE } from "@/data/campino.mjs";
import { getCampinoDays, getCampinoSlots, getFirstCampinoSlot } from "@/lib/campino.mjs";
import { formatEventDate, formatEventWeekday, toEventDate } from "@/lib/events";
import { CAMPINO_SPORTS, CampinoField } from "./CampinoField";
import { controlFocus, outlineAction, PageDialogContent } from "./InternalPage";
import "./campino-booking.css";

const shortDate = new Intl.DateTimeFormat("it-IT", {
  month: "short",
  timeZone: "UTC",
});

const summaryShortDate = new Intl.DateTimeFormat("it-IT", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

const phoneLayout = "(width < 768px), (orientation: landscape) and (pointer: coarse) and (width < 1024px) and (height <= 500px)";
const isPhoneLayout = () => window.matchMedia(phoneLayout).matches;
const subscribeToPhoneLayout = (onChange) => {
  const query = window.matchMedia(phoneLayout);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const isServerPhoneLayout = () => false;

const statuses = {
  free: { label: "Libero", Icon: Check, color: "text-[#215845]", surface: "border-[#327053] bg-white" },
  occupied: { label: "Occupato", Icon: CircleMinus, color: "text-[#41414A]", surface: "border-[#DFD7CB] bg-[#EDE9E3]" },
  reserved: { label: "Riservato", legend: "Riservato dall’Oratorio", Icon: LockKeyhole, color: "text-[#704000]", surface: "border-[#E4C89E] bg-[#FFF2DE]" },
  past: { label: "Orario passato", Icon: Clock, color: "text-[#5A5960]", surface: "border-[#E7E2DA] bg-[#F3F0ED]" },
};

const previewDays = getCampinoDays(CAMPINO_PREVIEW_RANGE);
const freeByDay = new Map(previewDays.map((day) => [day, getCampinoSlots(day).filter(({ status }) => status === "free").length]));

const arrowButton = `hidden h-11 w-11 sm:[@media(pointer:fine)]:grid lg:grid shrink-0 place-items-center rounded-full border border-[#E7E2DA] bg-white hover:border-[#19191B] disabled:opacity-40 ${controlFocus}`;

function DayStrip({ days, date, onChange }) {
  const strip = useRef(null);
  const selected = useRef(null);
  const current = days.indexOf(date);

  useEffect(() => {
    const container = strip.current;
    const button = selected.current;
    const bounds = container.getBoundingClientRect();
    const item = button.getBoundingClientRect();
    if (item.left < bounds.left || item.right > bounds.right) {
      container.scrollLeft += item.left - bounds.left - (bounds.width - item.width) / 2;
    }
  }, [date]);

  return (
    <div className="mt-4 flex min-w-0 items-center gap-2">
      <button type="button" aria-label="Giorno precedente" className={arrowButton} disabled={current === 0} onClick={() => onChange(days[current - 1])}>
        <ChevronLeft aria-hidden="true" size={18} />
      </button>
      <div
        ref={strip}
        role="group"
        aria-label="Giorni di esempio"
        data-lenis-prevent
        className="flex min-w-0 flex-1 snap-x gap-1.5 overflow-x-auto overscroll-x-contain px-1 pb-2 pt-1 sm:gap-2"
      >
        {days.map((day) => {
          const value = toEventDate(day);
          const active = day === date;
          const count = freeByDay.get(day);
          const availability = count === 1 ? "1 libero" : count + " liberi";
          return (
            <button
              key={day}
              ref={active ? selected : undefined}
              type="button"
              aria-label={formatEventDate(day) + ", " + availability}
              aria-pressed={active}
              onClick={() => onChange(day)}
              className={`group min-h-[5.75rem] w-[3.25rem] shrink-0 sm:w-16 snap-start rounded-2xl border border-[#DFD7CB] bg-[#F6F3EF] px-1 py-2 text-center aria-pressed:border-[#19191B] aria-pressed:bg-[#19191B] aria-pressed:text-white ${controlFocus}`}
            >
              <span className="block font-mono text-[11px] uppercase">{formatEventWeekday(value)}</span>
              <time dateTime={day} className="block tabular-nums">
                <span className="block font-display text-[22px] font-extrabold leading-none">{value.getUTCDate()}</span>
                <span className="block text-xs">{shortDate.format(value)}</span>
              </time>
              <span className="mt-1 block whitespace-nowrap text-[11px] font-semibold text-[#215845] group-aria-pressed:text-[#C7E9D7]">{availability}</span>
            </button>
          );
        })}
      </div>
      <button type="button" aria-label="Giorno successivo" className={arrowButton} disabled={current === days.length - 1} onClick={() => onChange(days[current + 1])}>
        <ChevronRight aria-hidden="true" size={18} />
      </button>
    </div>
  );
}

function SlotGrid({ slots, selection, onSelect, onSelectOpensDialog, slotGrid }) {
  return (
    <ul ref={slotGrid} className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
      {slots.map((slot) => {
        const { label, Icon, color, surface } = statuses[slot.status];
        const active = selection?.start === slot.start;
        const ActionIcon = active ? ArrowRight : Plus;
        const turn = slot.start + "–" + slot.end;
        const statusColor = active ? "text-white" : color;
        const content = (
          <>
            <span className="block whitespace-nowrap font-bold tabular-nums max-[359px]:text-sm md:text-sm xl:text-base">{turn}</span>
            <span className={`mt-1 flex items-start gap-1.5 text-xs font-semibold leading-tight group-focus-visible/slot:hidden ${statusColor}`}>
              <Icon aria-hidden="true" size={14} className="shrink-0" />
              {active ? "Libero · scelto" : label}
            </span>
          </>
        );
        const tile = "block min-h-16 w-full rounded-2xl border px-3 py-2 text-left md:px-2 xl:px-3";
        return (
          <li key={slot.start} className="min-w-0">
            {slot.status === "free" ? (
              <button
                type="button"
                aria-label={turn + ", " + label.toLowerCase()}
                aria-pressed={active}
                className={`${tile} ${surface} group/slot h-full transition-[border-color,background-color,color,box-shadow] hover:border-[#19191B] [@media(hover:hover)]:aria-[pressed=false]:hover:z-10 [@media(hover:hover)]:aria-[pressed=false]:hover:shadow-[4px_4px_0_#327053,0_8px_16px_#32705333] aria-pressed:border-[#19191B] aria-pressed:bg-[#19191B] aria-pressed:text-white [@media(hover:hover)]:aria-pressed:hover:border-[#34343A] [@media(hover:hover)]:aria-pressed:hover:bg-[#34343A] relative aria-pressed:z-10 aria-pressed:shadow-[4px_4px_0_#D60B52,0_8px_16px_#D60B5233] motion-reduce:transition-none ${controlFocus}`}
                aria-haspopup={onSelectOpensDialog ? "dialog" : undefined}
                onClick={(event) => onSelect(slot.start, event.currentTarget)}
              >
                {content}
                <span aria-hidden="true" className={`mt-1 hidden items-start gap-1.5 text-xs font-semibold leading-tight group-focus-visible/slot:flex ${statusColor}`}>
                  <ActionIcon size={14} className="shrink-0" />
                  {active ? "Riepilogo" : "Seleziona"}
                </span>
              </button>
            ) : (
              <div className={`${tile} ${surface} h-full`}>{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function BookingSummary({ sport, date, slot, confirmed, onConfirm, onClear, headingRef, inDialog = false }) {
  const Heading = inDialog ? DialogTitle : "h2";
  const values = [
    ["Sport", sport.label],
    ["Data", formatEventDate(date)],
    ["Fascia", slot ? slot.start + "–" + slot.end : "Da scegliere"],
    ["Durata", "60 minuti"],
  ];
  return (
    <>
      <Heading ref={headingRef} tabIndex={-1} id="campino-summary-title" className="pr-10 font-display text-xl font-extrabold tracking-tight sm:text-2xl">Riepilogo</Heading>
      <div role="status" aria-atomic="true" className="mt-3">
        <dl className="divide-y divide-[#E7E2DA] border-b border-[#E7E2DA]">
          {values.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-2 py-2.5">
              <dt className="text-sm text-[#5A5960]">{label}</dt>
              <dd className="min-w-0 text-right text-sm font-semibold [overflow-wrap:anywhere]">{value}</dd>
            </div>
          ))}
        </dl>
        {confirmed && (
          <p className="mt-3 flex items-start gap-2 rounded-xl bg-[#E9F4EE] p-3 text-sm font-semibold text-[#215845]">
            <CalendarCheck aria-hidden="true" size={18} className="shrink-0" />
            Simulazione completata. Nessuna prenotazione è stata registrata.
          </p>
        )}
      </div>
      <button
        type="button"
        disabled={!slot}
        aria-disabled={confirmed || undefined}
        onClick={confirmed ? undefined : onConfirm}
        className={`mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#D60B52] px-4 py-2 font-bold text-white transition-colors enabled:hover:bg-[#B50944] aria-disabled:bg-[#E9F4EE] aria-disabled:text-[#215845] aria-disabled:hover:bg-[#E9F4EE] disabled:bg-[#F3EFEA] disabled:text-[#5A5960] motion-reduce:transition-none lg:px-3 lg:text-sm xl:text-base ${controlFocus}`}
      >
        {confirmed ? "Conferma simulata" : "Simula conferma"}
        {confirmed ? <Check aria-hidden="true" size={17} /> : <ArrowRight aria-hidden="true" size={17} />}
      </button>
      {slot && (
        <button
          type="button"
          className={`mt-1 flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold text-[#41414A] underline-offset-4 hover:bg-[#F3EFEA] hover:underline ${controlFocus}`}
          onClick={onClear}
        >
          <CircleMinus aria-hidden="true" size={16} /> Rimuovi selezione
        </button>
      )}
      <p className="mt-3 text-xs leading-relaxed text-[#5A5960]">La simulazione non chiede dati personali e non invia nulla.</p>
    </>
  );
}

export function CampinoBooking() {
  const [sportId, setSportId] = useState(CAMPINO_SPORTS[0].id);
  const [date, setDate] = useState(CAMPINO_PREVIEW_RANGE.from);
  const [start, setStart] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const isPhone = useSyncExternalStore(subscribeToPhoneLayout, isPhoneLayout, isServerPhoneLayout);
  const summaryOpener = useRef(null);
  const summaryHeading = useRef(null);
  const slotGrid = useRef(null);
  const sport = CAMPINO_SPORTS.find(({ id }) => id === sportId);
  const slots = getCampinoSlots(date);
  const selection = slots.find((slot) => slot.start === start && slot.status === "free");
  const firstFree = getFirstCampinoSlot(previewDays, date);

  useEffect(() => {
    if (!isPhone) setSummaryOpen(false);
  }, [isPhone]);

  const openSummary = (opener) => {
    summaryOpener.current = opener;
    setSummaryOpen(true);
  };

  const clearSelection = () => {
    const chosenSlot = slotGrid.current?.querySelector('button[aria-pressed="true"]');
    summaryOpener.current = chosenSlot;
    if (!isPhone) chosenSlot?.focus({ preventScroll: true });
    setStart(null);
    setConfirmed(false);
    setSummaryOpen(false);
  };

  const summary = {
    sport, date, slot: selection, confirmed, headingRef: summaryHeading,
    onConfirm: () => setConfirmed(true),
    onClear: clearSelection,
  };

  const chooseDay = (nextDate) => {
    if (nextDate === date) return;
    setDate(nextDate);
    setStart(null);
    setConfirmed(false);
    setSummaryOpen(false);
  };

  return (
    <div className={`grid items-start gap-6 ${isPhone ? "" : "md:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] xl:grid-cols-[minmax(0,1.44fr)_minmax(0,1.57fr)_minmax(0,0.77fr)]"}`}>
      <div className={`min-w-0 ${isPhone ? "" : "md:row-span-2 xl:row-span-1"}`}>
        <CampinoField sport={sport} onChange={(id) => {
          if (id === sportId) return;
          setSportId(id);
          setConfirmed(false);
        }} />
      </div>
      <section
        aria-labelledby="campino-times-title"
        className={`min-w-0 rounded-3xl border-2 border-[#19191B] bg-white p-4 shadow-[6px_6px_0_#F39200] sm:p-5 xl:p-6 ${isPhone ? "" : "md:col-start-2 xl:col-start-auto"}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
          <h2 id="campino-times-title" className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-2xl xl:text-3xl">Giorni e orari</h2>
          <button
            type="button"
            className={`${outlineAction} ${controlFocus} px-4 text-sm disabled:opacity-50 lg:px-3 xl:px-4`}
            disabled={!firstFree}
            aria-haspopup={isPhone ? "dialog" : undefined}
            onClick={(event) => {
              setDate(firstFree.date);
              setStart(firstFree.slot.start);
              setConfirmed(false);
              if (isPhone) openSummary(event.currentTarget);
            }}
          >
            <Zap aria-hidden="true" size={16} /> Prima disponibilità
          </button>
        </div>
        {!firstFree && <p className="mt-3 text-sm text-[#5A5960]">Nessun turno libero da questa data in poi.</p>}
        <DayStrip days={previewDays} date={date} onChange={chooseDay} />
        <div className="mt-4 border-t border-[#E7E2DA] pt-4">
          <h3 className="flex items-center gap-2 font-bold">
            <CalendarDays aria-hidden="true" size={18} className="shrink-0 text-[color:var(--site-text-orange)]" />
            <time dateTime={date}>{formatEventDate(date)}</time>
          </h3>
          {slots.length ? (
            <SlotGrid slots={slots} selection={selection} onSelectOpensDialog={isPhone} slotGrid={slotGrid} onSelect={(value, opener) => {
              if (start !== value) {
                setStart(value);
                setConfirmed(false);
              } else if (!isPhone) {
                summaryHeading.current?.focus();
              }
              if (isPhone) openSummary(opener);
            }} />
          ) : (
            <p className="mt-3 text-sm text-[#5A5960]">Nessun turno in questa giornata.</p>
          )}
          <ul aria-label="Legenda degli orari" className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
            {Object.entries(statuses).map(([id, { label, legend, Icon, color }]) => (
              <li key={id} className={`inline-flex items-center gap-1.5 ${color}`}>
                <Icon aria-hidden="true" size={13} /> {legend ?? label}
              </li>
            ))}
          </ul>
        </div>
      </section>
      {isPhone ? selection && (
        <Dialog open={summaryOpen} onOpenChange={setSummaryOpen}>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={summaryOpen}
            className={`campino-summary-bar fixed inset-x-3 bottom-[calc(var(--site-safe-bottom)+0.75rem)] z-[45] mx-auto flex min-h-14 max-w-xl items-center justify-between gap-2 rounded-full bg-[#D60B52] px-4 py-2 text-left text-sm text-white shadow-[0_8px_24px_#19191B40] ${controlFocus}`}
            onClick={(event) => openSummary(event.currentTarget)}
          >
            <span className="min-w-0">
              <strong>Riepilogo</strong> · {summaryShortDate.format(toEventDate(date))} · {selection.start}–{selection.end}
            </span>
            <ChevronUp aria-hidden="true" size={18} className="shrink-0" />
          </button>
          <PageDialogContent
            closeLabel="Chiudi riepilogo"
            aria-describedby={undefined}
            overlayClassName="bg-black/[.55] motion-reduce:!animate-none"
            className="bottom-0 top-auto block max-h-[calc(100dvh-var(--site-safe-top)-0.75rem)] w-full max-w-xl translate-y-0 overflow-y-auto overscroll-contain rounded-t-3xl border-2 border-b-0 border-[#19191B] bg-white p-5 pb-[calc(var(--site-safe-bottom)+1.25rem)] sm:rounded-t-3xl sm:rounded-b-none motion-safe:data-[state=open]:!animate-[campino-summary-in_200ms_ease-out] motion-safe:data-[state=closed]:!animate-[campino-summary-out_160ms_ease-in_forwards]"
            data-lenis-prevent
            onOpenAutoFocus={(event) => {
              event.preventDefault();
              summaryHeading.current?.focus({ preventScroll: true });
            }}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              summaryOpener.current?.focus({ preventScroll: true });
            }}
          >
            <BookingSummary {...summary} inDialog />
          </PageDialogContent>
        </Dialog>
      ) : (
        <section aria-labelledby="campino-summary-title" className="min-w-0 rounded-3xl border-2 border-[#19191B] bg-white p-4 shadow-[6px_6px_0_#009FE3] sm:p-5 md:col-start-2 xl:col-start-auto xl:p-6">
          <BookingSummary {...summary} />
        </section>
      )}
    </div>
  );
}
