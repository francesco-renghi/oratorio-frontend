import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { HashRouter, Route, Routes, useLocation, useMatch, useNavigationType } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/figtree/400.css";
import "@fontsource/figtree/600.css";
import "@fontsource/figtree/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/700.css";
import "@/App.css";
import { Toaster } from "sonner";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Parish } from "@/components/site/Parish";
import { Community } from "@/components/site/Community";
import { Marquee } from "@/components/site/Marquee";
import { About } from "@/components/site/About";
import { Activities } from "@/components/site/Activities";
import { Events } from "@/components/site/Events";
import { Gallery } from "@/components/site/Gallery";
import { Support } from "@/components/site/Support";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Highlights } from "@/components/site/Highlights";
import { scrollToId } from "@/lib/content";
import { CALENDAR_PATH } from "@/lib/event-links.mjs";
import { focusContent, SECTION_PARAM } from "@/lib/nav";
import { usePageMeta } from "@/lib/meta";

// Le pagine interne arrivano solo quando si aprono: la homepage scarica meno codice.
// Il prototipo di prenotazione è dentro Campino, quindi si carica con quella pagina.
const Campino = lazy(() => import("@/pages/Campino"));
const Libro = lazy(() => import("@/pages/Libro"));
const Teatro = lazy(() => import("@/pages/Teatro"));
const Produzione = lazy(() => import("@/pages/Produzione"));
const Calendario = lazy(() => import("@/pages/Calendario").then((page) => ({ default: page.Calendario })));
const EventDetail = lazy(() => import("@/pages/Calendario").then((page) => ({ default: page.EventDetail })));
const Privacy = lazy(() => import("@/pages/Privacy"));
const NotFound = lazy(() => import("@/pages/NotFound"));

const Home = () => {
	usePageMeta();
	return (
		<>
			<Hero />
			<Community />
			<Marquee />
			<About />
			<Parish />
			<Activities />
			<Events />
			<Highlights />
			<Gallery />
			<Support />
			<Contact />
		</>
	);
};

// Primo elemento raggiungibile con Tab: porta al titolo della pagina saltando il menu.
const SkipLink = () => (
	<a
		href="#contenuto"
		onClick={(event) => {
			event.preventDefault();
			focusContent();
			document.querySelector("main h1, main h2")?.scrollIntoView({ block: "nearest" });
		}}
		className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-[calc(var(--site-safe-top)+1rem)] focus:z-[60] focus:rounded-full focus:bg-[#19191B] focus:px-5 focus:py-3 focus:font-bold focus:text-white focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D60B52]"
	>
		Vai al contenuto
	</a>
);

// Ripristina i mesi prima di misurare la pagina, così la riga torna alla stessa altezza.
const restoreAgenda = ({ rowId, openMonths, scrollY }) => {
	const row = document.getElementById(rowId);
	if (!row) return false;
	document.querySelectorAll("details[data-agenda-month]").forEach((month) => {
		month.open = openMonths.includes(month.dataset.agendaMonth);
	});
	row.focus({ preventScroll: true });
	if (window.__lenis) {
		window.__lenis.resize();
		window.__lenis.scrollTo(scrollY, { immediate: true });
	} else window.scrollTo(0, scrollY);
	return true;
};

// A ogni cambio pagina: torna in cima, oppure scorre alla sezione richiesta dal menu
// (anche da un link aperto in una nuova scheda: /#/?sezione=attivita).
const ScrollManager = () => {
	const { pathname, search, state, key } = useLocation();
	const inCalendar = Boolean(useMatch(CALENDAR_PATH));
	const navigationType = useNavigationType();
	const previousLocation = useRef(null);
	const section = pathname === "/" ? new URLSearchParams(search).get(SECTION_PARAM) : null;
	useEffect(() => {
		const target = section ?? state?.scrollTo;
		const previous = previousLocation.current;
		previousLocation.current = { target, inCalendar, agenda: state?.agenda };
		const returning = navigationType === "POP" && previous?.target;
		if (inCalendar) {
			// Una modifica ai filtri non deve riportare la pagina in cima.
			if (previous?.inCalendar) return;
			const agenda = previous?.agenda;
			if (navigationType === "POP" && agenda?.key === key && restoreAgenda(agenda)) return;
		}
		if (target && document.getElementById(target)?.matches("main section")) {
			const jump = () => {
				window.__lenis?.resize();
				scrollToId(target, { immediate: true });
			};
			const frame = requestAnimationFrame(() => {
				jump();
				focusContent(target);
			});
			// Aperta da un link (?sezione=), la pagina si assesta mentre arrivano foto e font:
			// la sezione resta agganciata per qualche istante, finché chi legge non scorre da sé.
			let release = () => {};
			if (section) {
				const observer = new ResizeObserver(jump);
				const events = ["wheel", "touchstart", "keydown", "pointerdown"];
				const timer = setTimeout(() => release(), 2500);
				release = () => {
					observer.disconnect();
					clearTimeout(timer);
					events.forEach((name) => window.removeEventListener(name, release));
				};
				observer.observe(document.body);
				events.forEach((name) => window.addEventListener(name, release, { passive: true }));
			}
			return () => {
				cancelAnimationFrame(frame);
				release();
			};
		}
		if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
		else window.scrollTo(0, 0);
		if (state?.focusDestination || returning) focusContent();
		return undefined;
	}, [inCalendar, state, key, section, navigationType]);
	return null;
};

function App() {
	const reducedMotion = useReducedMotion();
	const [mobileMenuActive, setMobileMenuActive] = useState(false);
	useEffect(() => {
		if (reducedMotion) return undefined;

		const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
		window.__lenis = lenis;
		let id;
		const raf = (t) => {
			lenis.raf(t);
			id = requestAnimationFrame(raf);
		};
		id = requestAnimationFrame(raf);
		return () => {
			cancelAnimationFrame(id);
			lenis.destroy();
			window.__lenis = null;
		};
	}, [reducedMotion]);

	return (
		<HashRouter>
			<div className="App grain">
				<SkipLink />
				<Navbar mobileMenuActive={mobileMenuActive} setMobileMenuActive={setMobileMenuActive} />
				<div inert={mobileMenuActive}>
					<main id="contenuto" className="pt-[var(--site-safe-top)]">
						{/* Cambiando pagina resta visibile quella attuale finché la nuova non è pronta
						    (React Router usa le transizioni). Solo aprendo direttamente una pagina interna
						    lo spazio resta vuoto per un attimo, senza far salire il footer.
						    ScrollManager sta qui dentro per scorrere e spostare il focus a pagina caricata. */}
						<Suspense fallback={<div className="min-h-screen" />}>
							<ScrollManager />
							<Routes>
								<Route path="/campino" element={<Campino />} />
								<Route path="/libro" element={<Libro />} />
								<Route path="/teatro" element={<Teatro />} />
								<Route path="/teatro/:slug" element={<Produzione />} />
								<Route path="/eventi" element={<Calendario />} />
								<Route path="/eventi/:slug" element={<EventDetail />} />
								<Route path="/privacy" element={<Suspense fallback={null}><Privacy /></Suspense>} />
								<Route path="/" element={<Home />} />
								<Route path="*" element={<Suspense fallback={null}><NotFound /></Suspense>} />
							</Routes>
						</Suspense>
					</main>
					<Footer />
				</div>
				<Toaster position="bottom-center" richColors />
			</div>
		</HashRouter>
	);
}

export default App;
