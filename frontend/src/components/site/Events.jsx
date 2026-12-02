import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Clock, MapPin } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { Zoomable } from "./Editorial";
import { EVENTS } from "@/data/events";

const SORTED = [...EVENTS].sort((a, b) => a.date.localeCompare(b.date));
const CATS = ["Tutti", "Ragazzi", "Famiglie", "Feste"];
const CAT_COLOR = { Ragazzi: "#009FE3", Famiglie: "#F39200", Feste: "#D60B52" };
const monthFmt = new Intl.DateTimeFormat("it-IT", {
	month: "long",
	year: "numeric",
});
const dayFmt = new Intl.DateTimeFormat("it-IT", { weekday: "short" });
const shortM = new Intl.DateTimeFormat("it-IT", { month: "short" });

const EventRow = ({ ev, i }) => {
	const d = new Date(`${ev.date}T00:00:00`);
	const color = CAT_COLOR[ev.category] ?? "#19191B";
	return (
		<motion.article
			data-testid={`event-item-${ev.slug}`}
			initial={{ opacity: 0, y: 30 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.1 }}
			transition={{
				duration: 0.7,
				delay: Math.min(i, 4) * 0.06,
				ease: [0.16, 1, 0.3, 1],
			}}
			className="group grid grid-cols-[72px_1fr] md:grid-cols-[120px_1fr_auto] gap-5 md:gap-8 items-center border-b border-[#E7E2DA] py-7 transition-colors duration-500 hover:bg-white px-2 md:px-4"
		>
			<div className="text-center">
				<p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A5960]">
					{dayFmt.format(d)}
				</p>
				<p
					className="font-display text-5xl md:text-7xl font-extrabold leading-none tracking-tighter"
					style={{ color }}
				>
					{d.getDate()}
				</p>
				<p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A5960]">
					{shortM.format(d)}
				</p>
			</div>
			<div className="min-w-0 break-words">
				<span
					className="inline-block rounded-full px-3 py-1 text-[11px] font-mono uppercase tracking-[0.15em] font-bold text-white"
					style={{
						background:
							color === "#009FE3" || color === "#F39200"
								? "#19191B"
								: color,
					}}
				>
					{ev.category}
				</span>
				<h3 className="mt-3 font-display text-2xl md:text-4xl font-extrabold tracking-tight transition-transform duration-500 group-hover:translate-x-2">
					{ev.title}
				</h3>
				<p className="mt-2 text-[#5A5960] max-w-2xl">
					{ev.description}
				</p>
				<p className="mt-3 flex flex-wrap gap-4 text-sm font-semibold text-[#19191B]">
					<span className="flex items-center gap-1.5">
						<Clock className="h-4 w-4" style={{ color }} />
						{ev.time}
					</span>
					<span className="flex items-center gap-1.5">
						<MapPin className="h-4 w-4" style={{ color }} />
						{ev.place}
					</span>
				</p>
			</div>
			{(ev.poster || ev.freeEntry) && (
				<div className="col-span-2 md:col-span-1">
					{ev.poster && (
						<div className="mx-auto w-full max-w-[200px] pb-3 pr-3">
							<Zoomable
								src={ev.poster}
								width={ev.posterSize?.width}
								height={ev.posterSize?.height}
								loading="lazy"
								alt={ev.posterAlt || `Locandina di ${ev.title}`}
								color={color}
								shadowOffset={9}
								testid={`event-poster-${ev.slug}`}
							/>
						</div>
					)}
					{ev.freeEntry && (
						<span className="font-mono text-xs uppercase tracking-[0.2em] text-[#5A5960]">
							Ingresso libero
						</span>
					)}
				</div>
			)}
		</motion.article>
	);
};

export const Events = () => {
	const [cat, setCat] = useState("Tutti");

	const grouped = useMemo(() => {
		const list = SORTED.filter(
			(e) => cat === "Tutti" || e.category === cat,
		);
		return list.reduce((acc, e) => {
			const k = monthFmt.format(new Date(`${e.date}T00:00:00`));
			(acc[k] = acc[k] || []).push(e);
			return acc;
		}, {});
	}, [cat]);

	return (
		<section
			id="eventi"
			data-testid="events-section"
			className="py-24 md:py-36"
		>
			<div className="mx-auto max-w-[1400px] px-5 md:px-10">
				<div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
					<div>
						<Reveal>
							<Eyebrow color="#F39200">Calendario</Eyebrow>
						</Reveal>
						<Reveal delay={0.1}>
							<h2 className="mt-6 font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-4xl sm:text-5xl lg:text-6xl">
								Cosa succede{" "}
								<span className="font-serif italic font-normal text-[#F39200]">
									in oratorio.
								</span>
							</h2>
						</Reveal>
					</div>
					<div className="flex flex-wrap gap-2" role="tablist">
						{CATS.map((c) => (
							<button
								key={c}
								data-testid={`events-filter-${c.toLowerCase()}`}
								onClick={() => setCat(c)}
								className={`rounded-full border-2 px-5 py-2 text-sm font-bold transition-colors duration-300 ${cat === c ? "bg-[#19191B] border-[#19191B] text-white" : "border-[#19191B] hover:bg-[#F3EFEA]"}`}
							>
								{c}
							</button>
						))}
					</div>
				</div>
				<div className="mt-14" data-testid="events-list">
					{Object.keys(grouped).length === 0 && (
						<p className="text-[#5A5960]">
							Nessun evento in questa categoria.
						</p>
					)}
					{Object.entries(grouped).map(([month, list]) => (
						<div key={month} className="mb-12">
							<h3 className="sticky top-[var(--site-navbar-height)] z-10 bg-[#FAF8F5] py-3 font-mono text-xs uppercase tracking-[0.3em] font-bold text-[#19191B] border-b-2 border-[#19191B]">
								{month}
							</h3>
							{list.map((ev, i) => (
								<EventRow key={ev.slug} ev={ev} i={i} />
							))}
						</div>
					))}
				</div>
			</div>
		</section>
	);
};
