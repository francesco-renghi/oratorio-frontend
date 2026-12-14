import { useEffect } from "react";

export const SITE_NAME = "Oratorio PerDiQua - ODV";
export const HOME_TITLE = `${SITE_NAME} di Cerbara`;
export const HOME_DESCRIPTION =
  "L’Oratorio PerDiQua - ODV di Cerbara. Una comunità di volontari che promuove attività per bambini e ragazzi, eventi, teatro e progetti culturali.";

const oneLine = (text) => text.replace(/\s+/g, " ").trim();

// Titolo della scheda e descrizione della pagina corrente.
export const usePageMeta = (title, description = HOME_DESCRIPTION) => {
  useEffect(() => {
    document.title = title ? `${oneLine(title)} · ${SITE_NAME}` : HOME_TITLE;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", oneLine(description));
  }, [title, description]);
};
