import { useLocation, useNavigate } from "react-router-dom";
import { scrollToId } from "@/lib/content";

// Navigazione comune a menu e footer: le voci in PAGES sono pagine, il resto sono sezioni della home.
const PAGES = {
	campino: "/campino",
	libro: "/libro",
	teatro: "/teatro",
};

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
