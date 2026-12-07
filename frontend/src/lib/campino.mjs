import { CAMPINO_BLOCKS, CAMPINO_PERIODS, CAMPINO_PREVIEW_NOW } from "../data/campino.mjs";

const TURN_MINUTES = 60;
const DAY_MS = 86_400_000;

const toMinutes = (time) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const toTime = (minutes) =>
  [Math.floor(minutes / 60), minutes % 60].map((part) => String(part).padStart(2, "0")).join(":");

export function getCampinoDays({ from, through }) {
  const start = Date.parse(from);
  const end = Date.parse(through);
  const days = [];
  for (let date = start; date <= end; date += DAY_MS) {
    days.push(new Date(date).toISOString().slice(0, 10));
  }
  return days;
}

export function getCampinoSlots(date, { periods = CAMPINO_PERIODS, blocks = CAMPINO_BLOCKS, now = CAMPINO_PREVIEW_NOW } = {}) {
  const period = periods.find(({ from, through }) => date >= from && date <= through);
  if (!period) return [];
  const blocksForDay = blocks.filter(({ from, through = from }) => date >= from && date <= through);
  const slots = [];

  for (const { open, close } of period.windows) {
    const closing = toMinutes(close);
    for (let time = toMinutes(open); time + TURN_MINUTES <= closing; time += TURN_MINUTES) {
      const start = toTime(time);
      let status = "free";
      for (const block of blocksForDay) {
        if (!block.starts || block.starts.includes(start)) status = block.status;
      }
      if (date + "T" + start < now) status = "past";
      slots.push({ start, end: toTime(time + TURN_MINUTES), status });
    }
  }

  return slots.sort((a, b) => a.start.localeCompare(b.start));
}

export function getFirstCampinoSlot(days, from) {
  for (const date of days) {
    if (date < from) continue;
    const slot = getCampinoSlots(date).find(({ status }) => status === "free");
    if (slot) return { date, slot };
  }
  return null;
}
