import { useLocation, useNavigate } from "react-router-dom";
import { scrollToId } from "@/lib/content";

// Navigazione comune a menu e footer: le voci in PAGES sono pagine, il resto sono sezioni della home.
const PAGES = {
	campino: "/campino",
	libro: "/libro",
	teatro: "/teatro",
};

// Indirizzi veri delle voci, per aprirle in una nuova scheda e farle seguire ai motori di ricerca.
// Libro e Teatro hanno pagine statiche (scripts/generate-content-pages.mjs); le sezioni della home
// usano ?sezione=, letto da ScrollManager in App.js.
export const SECTION_PARAM = "sezione";
const HREFS = {
	libro: "libro/",
	teatro: "teatro/",
	campino: "#/campino",
};
export const navHref = (id) => HREFS[id] ?? `#/?${SECTION_PARAM}=${encodeURIComponent(id)}`;

// Clic normale: stessa navigazione interna di prima. Con Ctrl/Cmd/Maiusc o altri tasti decide il browser.
export const isPlainClick = (event) =>
	event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

export const focusContent = (sectionId) => {
	const root = sectionId ? document.getElementById(sectionId) : document.querySelector("main");
	const target = root?.querySelector("h1, h2") ?? root;
	if (!target) return;
	if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
	target.focus({ preventScroll: true });
};

export const useGo = () => {
	const navigate = useNavigate();
	const { pathname } = useLocation();
	return (id, { focusDestination = false } = {}) => {
		if (PAGES[id]) navigate(PAGES[id], focusDestination ? { state: { focusDestination } } : undefined);
		else if (focusDestination) navigate("/", { replace: pathname === "/", state: { scrollTo: id, focusDestination } });
		else if (pathname !== "/") navigate("/", { state: { scrollTo: id } });
		else scrollToId(id);
	};
};
