import { useEffect, useState } from "react";
import { EVENTS } from "@/data/events";
import { CALENDAR_PATH } from "./event-links.mjs";

export { CALENDAR_PATH, eventPath } from "./event-links.mjs";
export const PAST_EVENTS_PATH = `${CALENDAR_PATH}?vista=passati`;

const sortedEvents = [...EVENTS].sort((a, b) => a.date.localeCompare(b.date));
const fullDate = new Intl.DateTimeFormat("it-IT", {
  dateStyle: "full",
  timeZone: "UTC",
});
const monthFormat = new Intl.DateTimeFormat("it-IT", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const weekdayFormat = new Intl.DateTimeFormat("it-IT", {
  weekday: "short",
  timeZone: "UTC",
});
const romeDate = new Intl.DateTimeFormat("it-IT", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "Europe/Rome",
});

export const toEventDate = (date) => new Date(`${date}T00:00:00Z`);
export const formatEventDate = (date) => fullDate.format(toEventDate(date));
export const formatEventWeekday = (date) => weekdayFormat.format(date);

export const groupEventsByMonth = (events) =>
  events.reduce((groups, event) => {
    const month = monthFormat.format(toEventDate(event.date));
    (groups[month] ??= []).push(event);
    return groups;
  }, {});

export const filterEventsByCategory = (events, category) =>
  category === "Tutti" ? events : events.filter((event) => event.category === category);

export const upcomingEvents = (today) =>
  sortedEvents.filter((event) => event.date >= today);

export const pastEvents = (today) =>
  sortedEvents
    .filter((event) => event.date < today)
    .sort((a, b) => b.date.localeCompare(a.date));

const dateInRome = (date) => {
  const parts = Object.fromEntries(
    romeDate.formatToParts(date).map(({ type, value }) => [type, value]),
  );
  return `${parts.year}-${parts.month}-${parts.day}`;
};

export const useTodayInRome = () => {
  const [today, setToday] = useState(() => dateInRome(new Date()));

  useEffect(() => {
    let timer;
    const updateToday = () => {
      window.clearTimeout(timer);
      const now = new Date();
      setToday(dateInRome(now));
      timer = window.setTimeout(updateToday, 60_000 - (now.getTime() % 60_000));
    };

    updateToday();
    document.addEventListener("visibilitychange", updateToday);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", updateToday);
    };
  }, []);

  return today;
};
