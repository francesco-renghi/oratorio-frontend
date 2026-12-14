import { lazy, Suspense, useEffect, useState } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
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
import Campino from "@/pages/Campino";
import Libro from "@/pages/Libro";
import Teatro from "@/pages/Teatro";
import Produzione from "@/pages/Produzione";
import { Calendario, EventDetail } from "@/pages/Calendario";
import { scrollToId } from "@/lib/content";
import { focusContent } from "@/lib/nav";
import { usePageMeta } from "@/lib/meta";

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

// A ogni cambio pagina: torna in cima, oppure scorre alla sezione richiesta dal menu.
const ScrollManager = () => {
	const { pathname, state, key } = useLocation();
	const theatreEntry = pathname === "/teatro" || pathname === "/teatro/" ? key : null;
	useEffect(() => {
		const target = state?.scrollTo ?? (theatreEntry && "teatro-palcoscenico");
		if (target) {
			const frame = requestAnimationFrame(() => {
				window.__lenis?.resize();
				scrollToId(target, { immediate: Boolean(theatreEntry || state?.focusDestination) });
				if (state?.focusDestination) focusContent(state.scrollTo);
			});
			return () => cancelAnimationFrame(frame);
		}
		if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
		else window.scrollTo(0, 0);
		if (state?.focusDestination) focusContent();
		return undefined;
	}, [pathname, state, theatreEntry]);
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
				<ScrollManager />
				<SkipLink />
				<Navbar mobileMenuActive={mobileMenuActive} setMobileMenuActive={setMobileMenuActive} />
				<div inert={mobileMenuActive}>
					<main id="contenuto" className="pt-[var(--site-safe-top)]">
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
					</main>
					<Footer />
				</div>
				<Toaster position="bottom-center" richColors />
			</div>
		</HashRouter>
	);
}

export default App;
