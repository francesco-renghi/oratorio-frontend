import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Instagram, Mail, ZoomIn } from "lucide-react";
import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Eyebrow } from "./Reveal";
import {
	PageDialogContent, PageReveal, controlFocus, outlineAction, pageContainer, sectionTitle,
} from "./InternalPage";
import { asset } from "@/lib/content";
import { cn } from "@/lib/utils";

// Immagine mostrata intera e ingrandibile con un tocco (copertina, locandine).
export const Zoomable = ({
	src,
	alt,
	color,
	testid,
	width,
	height,
	loading,
	shadowOffset = 12,
	internal = false,
}) => {
	const Content = internal ? PageDialogContent : DialogContent;
	return (
		<Dialog>
			<DialogTrigger asChild>
				<button
					type="button"
					data-testid={testid}
					aria-label={`Ingrandisci: ${alt}`}
					className={`group relative block w-full max-w-[380px] mx-auto cursor-zoom-in${internal ? ` rounded-md ${controlFocus}` : ""}`}
				>
					<img
						src={asset(src)}
						alt={alt}
						width={width}
						height={height}
						loading={loading}
						className={`h-auto w-full rounded-md border-2 border-[#19191B] transition-transform duration-300 ${internal
							? "motion-safe:group-hover:-translate-y-1 motion-reduce:transition-none"
							: "group-hover:-translate-y-1"}`}
						style={{ boxShadow: `${shadowOffset}px ${shadowOffset}px 0 ${color}` }}
					/>
					<span className="absolute bottom-3 right-3 h-10 w-10 rounded-full bg-[#19191B] text-white grid place-items-center">
						<ZoomIn className="h-4 w-4" />
					</span>
				</button>
			</DialogTrigger>
			<Content
				data-testid={`${testid}-lightbox`}
				aria-describedby={undefined}
				className={`w-auto max-w-[94vw] p-0 overflow-hidden bg-[#19191B] border-0 rounded-xl${internal ? " pt-14" : ""}`}
			>
				<DialogTitle className="sr-only">{alt}</DialogTitle>
				<img
					src={asset(src)}
					alt={alt}
					className={internal ? "block h-auto w-auto max-h-[calc(100dvh-6rem)] max-w-[94vw]" : "block h-auto w-auto max-h-[88vh] max-w-[94vw]"}
				/>
			</Content>
		</Dialog>
	);
};

const lineLink =
	`inline-flex min-h-11 w-fit max-w-full items-center gap-2 rounded-sm font-semibold text-[#19191B] underline decoration-2 underline-offset-4 transition-colors hover:text-[#D60B52] motion-reduce:transition-none [overflow-wrap:anywhere] ${controlFocus}`;

// Recapiti dedicati (email e Instagram): compaiono solo se compilati.
export const ContactLinks = ({ email, instagram, testid }) =>
	(email || instagram) && (
		<div className="mt-5 flex flex-col text-sm">
			{email && (
				<a
					data-testid={`${testid}-email-link`}
					href={`mailto:${email}`}
					className={lineLink}
				>
					<Mail aria-hidden="true" className="h-4 w-4 shrink-0" /> <span>{email}</span>
				</a>
			)}
			{instagram && (
				<a
					data-testid={`${testid}-instagram-link`}
					href={instagram}
					target="_blank"
					rel="noopener noreferrer"
					className={lineLink}
				>
					<Instagram aria-hidden="true" className="h-4 w-4 shrink-0" /> Instagram
				</a>
			)}
		</div>
	);

// Capitolo di testo: non compare finché non ha paragrafi. Può avere un elenco e dei numeri.
export const TextSection = ({
	eyebrow,
	title,
	paragraphs,
	list = [],
	stats = [],
	color = "#D60B52",
	testid,
}) =>
	paragraphs.length > 0 && (
		<section
			data-testid={testid}
			className="py-14 md:py-20 border-t border-[#E7E2DA]"
		>
			<div className={`${pageContainer} grid gap-8 lg:grid-cols-12`}>
				<div className="lg:col-span-4">
					{eyebrow && (
						<PageReveal>
							<Eyebrow color={color}>{eyebrow}</Eyebrow>
						</PageReveal>
					)}
					<PageReveal delay={0.1}>
						<h2 className={eyebrow ? `mt-5 ${sectionTitle}` : sectionTitle}>
							{title}
						</h2>
					</PageReveal>
				</div>
				<PageReveal
					delay={0.15}
					className="lg:col-span-7 lg:col-start-6 space-y-5 text-base md:text-lg text-[#5A5960] leading-relaxed"
				>
					{paragraphs.map((p) => (
						<p key={p}>{p}</p>
					))}
					{list.length > 0 && (
						<ul className="space-y-2">
							{list.map((l) => (
								<li key={l} className="flex gap-3">
									<span
										className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full"
										style={{ background: color }}
									/>
									{l}
								</li>
							))}
						</ul>
					)}
					{stats.length > 0 && (
						<dl className="!mt-10 grid grid-cols-2 md:grid-cols-3 gap-px bg-[#E7E2DA] border border-[#E7E2DA]">
							{stats.map((st) => (
								<div
									key={st.label}
									className="bg-[#FAF8F5] p-5"
								>
									<dd className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-[#19191B]">
										{st.value}
									</dd>
									<dt className="mt-1 text-sm text-[#5A5960] leading-snug">
										{st.label}
									</dt>
								</div>
							))}
						</dl>
					)}
				</PageReveal>
			</div>
		</section>
	);

// Galleria con ingrandimento: non compare finché non ha immagini.
export const MediaGallery = ({ title, items, testid, mosaic = false, album }) => {
	const [activeIndex, setActiveIndex] = useState(null);
	const reducedMotion = useReducedMotion();
	const opener = useRef(null);
	const active = items[activeIndex];
	const canNavigate = items.length > 1;
	const move = (offset) => {
		setActiveIndex((index) => (index + offset + items.length) % items.length);
	};

	if (items.length === 0) return null;
	return (
		<section
			data-testid={testid}
			className={mosaic
				? "bg-[#19191B] py-24 text-[#FAF8F5] md:py-36"
				: "border-t border-[#E7E2DA] py-14 md:py-20"}
		>
			<div className={pageContainer}>
				<PageReveal>
					<h2 className={sectionTitle}>{title}</h2>
				</PageReveal>
				<div className={mosaic
					? "mt-14 grid grid-cols-1 gap-4 sm:auto-rows-[260px] sm:grid-cols-2 md:grid-cols-4"
					: "mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4"}>
					{items.map((g, i) => (
						<motion.button
							key={g.src}
							type="button"
							data-testid={`${testid}-item-${i}`}
							initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
							whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
							whileFocus={reducedMotion ? undefined : { opacity: 1, scale: 1, transition: { duration: 0 } }}
							viewport={{ once: true, amount: 0.12 }}
							transition={{ duration: 0.9, delay: (i % 4) * 0.07, ease: [0.16, 1, 0.3, 1] }}
							onClick={(event) => {
								opener.current = event.currentTarget;
								setActiveIndex(i);
							}}
							className={cn(
								"group relative overflow-hidden rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:!transform-none motion-reduce:!opacity-100",
								mosaic
									? "aspect-[var(--photo-ratio)] cursor-pointer bg-[#2a2a2e] focus-visible:outline-[#FAF8F5] sm:aspect-auto"
									: "aspect-[4/3] cursor-zoom-in bg-[#19191B] focus-visible:outline-[#19191B]",
								mosaic && g.layout,
							)}
							style={mosaic ? { "--photo-ratio": `${g.width} / ${g.height}` } : undefined}
							aria-label={`Ingrandisci: ${g.alt}`}
							aria-haspopup="dialog"
						>
							<img
								src={asset(g.thumbnail ?? g.src)}
								alt={g.alt}
								width={g.width}
								height={g.height}
								loading="lazy"
								decoding="async"
								className={cn("absolute inset-0 h-full w-full", mosaic
									? "object-cover transition-[transform,filter] [transition-duration:1.1s] [@media(hover:hover)_and_(pointer:fine)]:grayscale-[40%] group-hover:grayscale-0 group-focus-visible:grayscale-0 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105 motion-reduce:transition-none"
									: "object-contain")}
							/>
							{mosaic && g.caption && (
								<span
									aria-hidden="true"
									className="pointer-events-none absolute bottom-4 left-4 right-4 hidden w-fit rounded-full bg-[#FAF8F5] px-3 py-1 text-left text-xs font-semibold text-[#19191B] opacity-0 transition-[opacity,transform] duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:translate-y-2 motion-safe:group-hover:translate-y-0 motion-safe:group-focus-visible:translate-y-0 motion-reduce:transition-none lg:[@media(hover:hover)_and_(pointer:fine)]:block"
								>
									{g.caption}
								</span>
							)}
						</motion.button>
					))}
				</div>
				{album && (
					<a
						href={album.url}
						className={cn(outlineAction, controlFocus, "mt-8 border-current hover:text-[#19191B]")}
					>
						{album.label}
						<ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
					</a>
				)}
			</div>
			<Dialog open={!!active} onOpenChange={(open) => !open && setActiveIndex(null)}>
				<PageDialogContent
					data-testid={`${testid}-lightbox`}
					aria-describedby={undefined}
					closeLabel="Chiudi visualizzatore"
					closeClassName="top-2 right-2 grid h-11 w-11 place-items-center rounded-full opacity-100 focus:ring-white focus:ring-offset-[#19191B] data-[state=open]:bg-white/10 data-[state=open]:text-white"
					className="max-w-5xl gap-0 overflow-hidden rounded-2xl border-0 bg-[#19191B] p-0 pt-14 text-white"
					onCloseAutoFocus={(event) => {
						event.preventDefault();
						opener.current?.focus();
					}}
					onKeyDown={(event) => {
						if (!canNavigate) return;
						if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
							event.preventDefault();
							move(event.key === "ArrowLeft" ? -1 : 1);
						}
					}}
				>
					<DialogTitle className="sr-only">{title}</DialogTitle>
					{active && (
						<img
							src={asset(active.src)}
							alt={active.alt}
							className="block h-[min(68dvh,calc(100dvh-8rem))] w-full object-contain"
						/>
					)}
					{canNavigate && (
						<div className="flex items-center justify-center gap-5 p-2">
							<button
								type="button"
								aria-label="Foto precedente"
								onClick={() => move(-1)}
								className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
							>
								<ChevronLeft aria-hidden="true" className="h-5 w-5" />
							</button>
							<p role="status" className="min-w-[7ch] text-center font-mono text-sm">
								{activeIndex + 1} / {items.length}
								<span className="sr-only">. {active?.alt}</span>
							</p>
							<button
								type="button"
								aria-label="Foto successiva"
								onClick={() => move(1)}
								className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
							>
								<ChevronRight aria-hidden="true" className="h-5 w-5" />
							</button>
						</div>
					)}
				</PageDialogContent>
			</Dialog>
		</section>
	);
};
