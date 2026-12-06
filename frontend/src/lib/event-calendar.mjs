import { publicEventUrl, SITE_ORIGIN } from "./event-links.mjs";

const host = new URL(SITE_ORIGIN).hostname;
const timeZone = "Europe/Rome";
const encoder = new TextEncoder();
const romeTimeZone = [
  "BEGIN:VTIMEZONE",
  `TZID:${timeZone}`,
  "BEGIN:STANDARD",
  "DTSTART:19961027T030000",
  "TZOFFSETFROM:+0200",
  "TZOFFSETTO:+0100",
  "TZNAME:CET",
  "RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU",
  "END:STANDARD",
  "BEGIN:DAYLIGHT",
  "DTSTART:19960331T020000",
  "TZOFFSETFROM:+0100",
  "TZOFFSETTO:+0200",
  "TZNAME:CEST",
  "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU",
  "END:DAYLIGHT",
  "END:VTIMEZONE",
];

const escapeText = (value) => value
  .replace(/\\/g, "\\\\")
  .replace(/\r\n|\r|\n/g, "\\n")
  .replace(/[;,]/g, "\\$&");
const dateValue = (date) => date.replaceAll("-", "");
const localTime = (date, time) => `${dateValue(date)}T${time.replace(":", "")}00`;

function nextDay(date) {
  const day = new Date(`${date}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + 1);
  return day.toISOString().slice(0, 10);
}

function foldLine(line) {
  let folded = "";
  let bytes = 0;
  for (const char of line) {
    const size = encoder.encode(char).length;
    if (bytes + size > 75) {
      folded += "\r\n ";
      bytes = 1;
    }
    folded += char;
    bytes += size;
  }
  return folded;
}

function eventLines(event, stamp) {
  const { date, time, endTime } = event;
  const dates = time ? [`DTSTART;TZID=${timeZone}:${localTime(date, time)}`] : [
    `DTSTART;VALUE=DATE:${dateValue(date)}`,
    `DTEND;VALUE=DATE:${dateValue(nextDay(date))}`,
  ];
  if (time && endTime) {
    dates.push(`DTEND;TZID=${timeZone}:${localTime(endTime < time ? nextDay(date) : date, endTime)}`);
  }
  const url = publicEventUrl(event.slug);
  return [
    "BEGIN:VEVENT",
    `UID:${event.slug}@${host}`,
    `DTSTAMP:${stamp}`,
    ...dates,
    `SUMMARY:${escapeText(event.title)}`,
    `LOCATION:${escapeText(event.place)}`,
    `DESCRIPTION:${escapeText(`${event.description}\n\n${url}`)}`,
    `URL:${url}`,
    "END:VEVENT",
  ];
}

export function createEventCalendar(events, now = new Date()) {
  const stamp = now.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Oratorio PerDiQua//Calendario eventi//IT",
    "CALSCALE:GREGORIAN",
    ...(events.some(({ time }) => time) ? romeTimeZone : []),
    ...events.flatMap((event) => eventLines(event, stamp)),
    "END:VCALENDAR",
  ];
  return lines.map(foldLine).join("\r\n") + "\r\n";
}

export function downloadEventCalendar(events, filename) {
  const file = new Blob([createEventCalendar(events)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
