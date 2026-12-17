import { Fragment, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X, Heart } from "lucide-react";
import { useLocation } from "react-router-dom";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Logo } from "./Logo";
import { CAMPINO_NAME } from "@/lib/content";
import { isPlainClick, navHref, useGo } from "@/lib/nav";

const LINKS = [
	["chi-siamo", "Chi siamo"],
	["attivita", "Attività"],
	["eventi", "Eventi"],
	["progetti", "Progetti"],
	["galleria", "Galleria"],
	["campino", CAMPINO_NAME],
	["contatti", "Contatti"],
];

const PROJECT_LINKS = [
	["libro", "Il Nostro Libro"],
	["teatro", "Teatro"],
];

const desktopLinkClass =
	"group relative px-3.5 py-2 text-center text-sm font-semibold text-[#19191B] whitespace-nowrap";
const desktopUnderline =
	"absolute left-3.5 right-3.5 bottom-1 h-[2px] bg-[#D60B52] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100 group-data-[state=open]:scale-x-100";

const DesktopProjects = ({ label, go }) => {
	const [open, setOpen] = useState(false);
	return (
		<DropdownMenu modal={false} open={open} onOpenChange={setOpen}>
			<DropdownMenuTrigger asChild>
				<button
					type="button"
					data-testid="nav-link-progetti"
					className={`${desktopLinkClass} inline-flex items-center gap-1`}
				>
					{label}
					<ChevronDown aria-hidden="true" className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
					<span className={desktopUnderline} />
				</button>
			</DropdownMenuTrigger>
			<DropdownMenuContent
				align="start"
				data-testid="nav-projects-menu"
				className="min-w-[155px] rounded-2xl border-[#E7E2DA] bg-[#FAF8F5] p-1.5 text-[#19191B]"
			>
				{PROJECT_LINKS.map(([id, name]) => (
					<DropdownMenuItem
						key={id}
						asChild
						className="cursor-pointer rounded-xl px-3 py-2 font-semibold focus:bg-[#F3EFEA]"
					>
						<a
							href={navHref(id)}
							data-testid={`nav-link-${id}`}
							onClick={(event) => {
								if (!isPlainClick(event)) return;
								event.preventDefault();
								setOpen(false);
								go(id);
							}}
						>
							{name}
						</a>
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
};

export const Navbar = ({ mobileMenuActive, setMobileMenuActive }) => {
	const reducedMotion = useReducedMotion();
	const [open, setOpen] = useState(false);
	const [projectsOpen, setProjectsOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const [phoneScrolled, setPhoneScrolled] = useState(false);
	const pendingSection = useRef(null);
	const menuToggle = useRef(null);

	useEffect(() => {
		const onScroll = () => {
			const { scrollY } = window;
			setScrolled(scrollY > 40);
			setPhoneScrolled(scrollY > 8);
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	useEffect(() => {
		if (!open) return;
		const desktop = window.matchMedia("(min-width: 1280px)");
		const closeOnDesktop = () => {
			if (desktop.matches) setOpen(false);
		};
		desktop.addEventListener("change", closeOnDesktop);
		return () => desktop.removeEventListener("change", closeOnDesktop);
	}, [open]);

	const goTo = useGo();
	const { pathname } = useLocation();
	const closeMenu = () => {
		menuToggle.current?.focus({ preventScroll: true });
		setOpen(false);
	};

	const go = (id) => {
		if (open) {
			pendingSection.current = id;
			closeMenu();
		} else if (!mobileMenuActive) {
			goTo(id);
		}
	};

	const onMenuClosed = () => {
		setMobileMenuActive(false);
		setProjectsOpen(false);
		const id = pendingSection.current;
		pendingSection.current = null;
		if (id) goTo(id, { focusDestination: true });
	};

	const toggleMenu = () => {
		if (open) {
			closeMenu();
		} else if (!mobileMenuActive) {
			menuToggle.current?.focus({ preventScroll: true });
			setMobileMenuActive(true);
			setOpen(true);
		}
	};

	// Clic normale: navigazione interna di sempre; Ctrl/Cmd+clic e simili aprono l’indirizzo vero.
	const followLink = (id) => (event) => {
		if (!isPlainClick(event)) return;
		event.preventDefault();
		go(id);
	};

	const handleMenuKey = (event) => {
		if (!mobileMenuActive) return;
		if (event.key === "Escape") {
			event.preventDefault();
			closeMenu();
		}
		if (event.key !== "Tab") return;
		if (!open) {
			event.preventDefault();
			return;
		}
		const buttons = [...event.currentTarget.querySelectorAll("a[href], button:not(:disabled)")]
			.filter((button) => button.getClientRects().length > 0);
		const first = buttons[0];
		const last = buttons.at(-1);
		if (event.shiftKey ? event.target === first : event.target === last) {
			event.preventDefault();
			(event.shiftKey ? last : first)?.focus();
		}
	};

	return (
		<div
			className="site-nav-shell fixed top-0 inset-x-0 z-50 pt-[var(--site-safe-top)]"
			data-phone-solid={phoneScrolled || open}
			role={mobileMenuActive ? "dialog" : "banner"}
			aria-modal={mobileMenuActive || undefined}
			aria-label={mobileMenuActive ? "Menu di navigazione" : undefined}
			onKeyDown={handleMenuKey}
		>
			<div
				aria-hidden="true"
				className="site-nav-safe-area pointer-events-none fixed inset-x-0 top-0 h-[var(--site-safe-top)] bg-[#FAF8F5]"
			/>
			<div
				id="site-navbar"
				className={`motion-safe:transition-[background-color,border-color] duration-500 border-b ${scrolled || open ? "border-[#E7E2DA] bg-[#FAF8F5]/[0.65] backdrop-blur-xl" : "border-transparent"}`}
			>
				<div className="site-nav-insets mx-auto max-w-[1400px] md:[--nav-gutter:2.5rem] h-[var(--site-navbar-row-height)] flex items-center justify-between gap-2">
					<button
						data-testid="nav-logo"
						onClick={() => go("top")}
						aria-label={pathname === "/" ? "Torna su" : "Vai alla homepage"}
					>
						<Logo />
					</button>
					<nav className="hidden xl:flex items-center">
						{LINKS.map(([id, label]) =>
							id === "progetti" ? (
								<DesktopProjects key={id} label={label} go={go} />
							) : (
								<a
									key={id}
									href={navHref(id)}
									data-testid={`nav-link-${id}`}
									onClick={followLink(id)}
									className={desktopLinkClass}
								>
									{label}
									<span className={desktopUnderline} />
								</a>
							),
						)}
					</nav>
					<div className="flex items-center gap-2">
						<a
							data-testid="nav-donate-btn"
							href={navHref("sostieni")}
							onClick={followLink("sostieni")}
							className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#D60B52] text-white px-5 py-2.5 text-sm font-bold transition-transform duration-300 hover:-translate-y-0.5 active:scale-95"
						>
							<Heart className="h-4 w-4" /> Sostienici
						</a>
						<button
							data-testid="nav-mobile-toggle"
							ref={menuToggle}
							onClick={toggleMenu}
							className="xl:hidden h-11 w-11 grid place-items-center rounded-full border border-[#19191B]"
							aria-label="Menu"
							aria-expanded={open}
							aria-controls="site-mobile-menu"
						>
							{open ? (
								<X className="h-5 w-5" />
							) : (
								<Menu className="h-5 w-5" />
							)}
						</button>
					</div>
				</div>
			</div>
			<AnimatePresence onExitComplete={onMenuClosed}>
				{open && (
					<motion.nav
						id="site-mobile-menu"
						data-testid="nav-mobile-menu"
						initial={reducedMotion ? false : { height: 0 }}
						animate={{ height: "auto" }}
						exit={{ height: 0 }}
						transition={reducedMotion ? { duration: 0 } : undefined}
						className="xl:hidden overflow-hidden"
					>
						<div
							className="site-nav-menu-items site-nav-insets pb-8 pt-2 flex flex-col overflow-y-auto"
							data-lenis-prevent
						>
							{[...LINKS, ["sostieni", "Sostienici"]].map(([id, label], i) => {
								const isProjects = id === "progetti";
								const Item = isProjects ? "button" : "a";
								return (
									<Fragment key={id}>
										<Item
											type={isProjects ? "button" : undefined}
											href={isProjects ? undefined : navHref(id)}
											data-testid={`nav-mobile-link-${id}`}
											onClick={isProjects ? () => setProjectsOpen((value) => !value) : followLink(id)}
											aria-expanded={isProjects ? projectsOpen : undefined}
											aria-controls={isProjects ? "site-mobile-projects" : undefined}
											className="group text-left font-display text-3xl font-extrabold py-2 border-b border-[#E7E2DA] flex items-baseline gap-3"
										>
											<span className="font-mono text-xs text-[#D60B52]">
												0{i + 1}
											</span>
											{label}
											{isProjects && (
												<ChevronDown aria-hidden="true" className="ml-auto h-5 w-5 shrink-0 self-center motion-safe:transition-transform group-aria-expanded:rotate-180" />
											)}
										</Item>
										{isProjects && (
											<div id="site-mobile-projects" hidden={!projectsOpen} className="border-b border-[#E7E2DA] py-1 pl-7">
												{PROJECT_LINKS.map(([projectId, name]) => (
													<a
														key={projectId}
														href={navHref(projectId)}
														data-testid={`nav-mobile-link-${projectId}`}
														onClick={followLink(projectId)}
														className="flex min-h-11 w-full items-center rounded-lg px-2 text-left text-lg font-bold motion-safe:transition-colors hover:bg-[#F3EFEA]"
													>
														{name}
													</a>
												))}
											</div>
										)}
									</Fragment>
								);
							})}
						</div>
					</motion.nav>
				)}
			</AnimatePresence>
		</div>
	);
};
