import { useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import { Dialog, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { PageDialogContent, controlFocus } from "./InternalPage";
import { asset } from "@/lib/content";

const buttonClass =
	`inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-[#19191B] px-3 py-2 text-sm font-bold transition-colors hover:bg-[#39275B] hover:text-white motion-reduce:transition-none ${controlFocus} focus-visible:outline-[#39275B] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-[#19191B]`;

export default function BookReader({ pages: originalPages }) {
	// Le immagini mantengono la numerazione dell'edizione originale.
	const pages = originalPages
		.map((page, index) => ({ ...page, imageNumber: index + 1 }))
		.filter(({ label }) => label === "Frontespizio" || /^Capitolo 1\b/.test(label));
	const [index, setIndex] = useState(0);
	const [textMode, setTextMode] = useState(false);
	const [zoomed, setZoomed] = useState(false);
	const titleRef = useRef(null);
	const reader = useRef(null);
	const swipe = useRef(null);
	const selectId = useId();
	const page = pages[index];
	const number = index + 1;
	const showsText = textMode && page.paragraphs.length > 0;
	const canZoom = !showsText;
	const isZoomed = zoomed && canZoom;
	const imagePath = `img/libro/estratto/${String(page.imageNumber).padStart(2, "0")}.webp`;

	const startReading = () => {
		setIndex(0);
		setZoomed(false);
	};

	const changePage = (next) => {
		const target = Math.max(0, Math.min(next, pages.length - 1));
		if (target === index) return;
		reader.current?.scrollTo(0, 0);
		setIndex(target);
	};

	const onKeyDown = (event) => {
		if (event.target.tagName === "SELECT" || (isZoomed && reader.current?.contains(event.target))) return;
		if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
			event.preventDefault();
			changePage(index + (event.key === "ArrowLeft" ? -1 : 1));
		}
	};

	const swipeStart = (event) => {
		if (isZoomed || event.pointerType !== "touch" || !event.isPrimary) return;
		swipe.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
	};

	const swipeEnd = (event) => {
		const start = swipe.current;
		if (start?.id !== event.pointerId) return;
		swipe.current = null;
		const dx = event.clientX - start.x;
		const dy = event.clientY - start.y;
		if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
			changePage(index + (dx < 0 ? 1 : -1));
		}
	};

	return (
		<Dialog>
			<DialogTrigger asChild>
				<button
					type="button"
					data-testid="libro-estratto-trigger"
					onClick={startReading}
					className={`mt-6 ${buttonClass} px-6 py-2.5 text-base`}
				>
					Leggi il 1º capitolo
				</button>
			</DialogTrigger>
			<PageDialogContent
				data-testid="libro-estratto"
				aria-describedby={undefined}
				onOpenAutoFocus={(event) => {
					event.preventDefault();
					titleRef.current?.focus({ preventScroll: true });
				}}
				onKeyDown={onKeyDown}
				className="book-reader-dialog max-w-3xl grid-rows-[auto_auto_minmax(0,1fr)] gap-0 overflow-hidden rounded-3xl border-2 border-[#19191B] bg-[#F3EFEA] p-0 sm:rounded-3xl"
			>
				<DialogTitle
					ref={titleRef}
					tabIndex={-1}
					className="px-4 py-4 pr-14 font-display text-2xl font-extrabold tracking-tight focus:outline-none sm:px-5 sm:pr-14 sm:text-3xl"
				>
					Sfoglia l’estratto
				</DialogTitle>
				<div className="flex min-w-0 flex-col gap-2 border-y border-[#E7E2DA] px-3 py-2 md:flex-row md:items-center md:justify-between md:px-5">
					<div className="flex min-w-0 flex-1 items-center justify-between gap-2">
						<button
							type="button"
							aria-label="Pagina precedente"
							onClick={() => changePage(index - 1)}
							disabled={index === 0}
							className={buttonClass}
						>
							<ChevronLeft className="h-5 w-5 shrink-0" />
							<span className="hidden sm:inline">Indietro</span>
						</button>
						<label htmlFor={selectId} className="sr-only">
							Vai alla pagina
						</label>
						<select
							id={selectId}
							value={index}
							onChange={(event) => changePage(Number(event.target.value))}
							className={`min-h-11 min-w-0 flex-1 truncate rounded-xl border border-[#19191B] bg-white px-2 py-2 text-sm text-[#19191B] ${controlFocus}`}
						>
							{pages.map((item, position) => (
								<option key={position} value={position}>
									{position + 1} / {pages.length} · {item.label}
								</option>
							))}
						</select>
						<button
							type="button"
							aria-label="Pagina successiva"
							onClick={() => changePage(index + 1)}
							disabled={index === pages.length - 1}
							className={buttonClass}
						>
							<span className="hidden sm:inline">Avanti</span>
							<ChevronRight className="h-5 w-5 shrink-0" />
						</button>
					</div>
					<div className="flex shrink-0 flex-wrap items-center justify-center gap-2">
						<button
							type="button"
							aria-pressed={textMode}
							onClick={() => {
								setTextMode(!textMode);
								setZoomed(false);
							}}
							className={buttonClass}
						>
							{textMode ? "Pagina originale" : "Leggi come testo"}
						</button>
						{canZoom && (
							<button
								type="button"
								aria-pressed={zoomed}
								onClick={() => setZoomed(!zoomed)}
								className={buttonClass}
							>
								{zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
								{zoomed ? "Adatta" : "Ingrandisci"}
							</button>
						)}
					</div>
				</div>
				<p className="sr-only" role="status">
					Pagina {number} di {pages.length}. {page.label}
				</p>
				<div className="grid min-h-0 min-w-0 p-2 sm:p-3">
					<div
						ref={reader}
						role="region"
						aria-label={`Pagina ${number} · ${page.label}`}
						tabIndex={0}
						data-testid="libro-estratto-pagina"
						data-lenis-prevent
						onPointerDown={swipeStart}
						onPointerUp={swipeEnd}
						onPointerCancel={() => { swipe.current = null; }}
						className={`${controlFocus} ${
							isZoomed
								? "min-h-0 min-w-0 overflow-auto overscroll-contain rounded-lg bg-white"
								: showsText
									? "min-h-0 min-w-0 touch-pan-y overflow-y-auto overscroll-contain rounded-lg bg-white"
									: "min-h-0 min-w-0 touch-pan-y overflow-hidden rounded-lg bg-[#E7E2DA]"
						}`}
					>
						{showsText ? (
							<div className="mx-auto max-w-2xl space-y-4 px-5 py-6 text-base leading-relaxed sm:px-10 sm:text-lg">
								<h3 className="font-display text-xl font-extrabold text-[#39275B]">{page.label}</h3>
								{page.paragraphs.map((paragraph, position) => (
									<p key={position}>{paragraph}</p>
								))}
							</div>
						) : (
							<img
								key={imagePath}
								src={asset(imagePath)}
								alt={page.label}
								width={1074}
								height={1650}
								draggable={false}
								className={isZoomed ? "block h-auto w-[min(200%,66rem)] max-w-none" : "block h-full w-full object-contain"}
							/>
						)}
					</div>
				</div>
			</PageDialogContent>
		</Dialog>
	);
}
