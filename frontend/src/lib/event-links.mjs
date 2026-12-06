export const SITE_ORIGIN = "https://oratorioperdiqua.it";
export const CALENDAR_PATH = "/eventi";
export const eventPath = (slug) => `${CALENDAR_PATH}/${encodeURIComponent(slug)}`;
export const publicEventUrl = (slug) => `${SITE_ORIGIN}${eventPath(slug)}/`;
