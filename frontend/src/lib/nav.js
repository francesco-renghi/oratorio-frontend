import { useLocation, useNavigate } from "react-router-dom";
import { scrollToId } from "@/lib/content";

// Navigazione comune a menu e footer: le voci in PAGES sono pagine, il resto sono sezioni della home.
const PAGES = {
	campino: "/campino",
	libro: "/libro",
	teatro: "/teatro",
	"materiali-scuole": "/materiali-scuole",
};

export const useGo = () => {
	const navigate = useNavigate();
	const { pathname } = useLocation();
	return (id) => {
		if (PAGES[id]) navigate(PAGES[id]);
		else if (pathname !== "/") navigate("/", { state: { scrollTo: id } });
		else scrollToId(id);
	};
};
