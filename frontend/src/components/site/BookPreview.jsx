import { useRef, useState } from "react";
import {
	Dialog,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { PageDialogContent, controlFocus } from "./InternalPage";
import { asset } from "@/lib/content";
import "./book-preview.css";

const VIEWS = [
	["Fronte", 0],
	["Dorso", 90],
	["Retro", 180],
];

const controlClass =
	`inline-flex min-h-11 items-center justify-center rounded-full border-2 border-[#19191B] px-4 py-2 text-center text-sm font-bold transition-colors hover:bg-white motion-reduce:transition-none ${controlFocus} focus-visible:outline-[#39275B]`;

function FlapDetails({ panels }) {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<button type="button" className={controlClass}>
					Ingrandisci le alette
				</button>
			</DialogTrigger>
			<PageDialogContent
				aria-describedby={undefined}
				className="max-w-3xl grid-cols-1 overflow-hidden rounded-3xl bg-[#FAF8F5] p-0"
			>
				<div
					className="max-h-[80vh] overflow-y-auto overscroll-contain p-5 sm:p-8 supports-[height:100dvh]:max-h-[80dvh]"
					data-lenis-prevent
				>
					<DialogTitle className="pr-8 font-display text-2xl font-extrabold">
						Le alette
					</DialogTitle>
					<div className="mt-6 grid gap-6 sm:grid-cols-2">
						{[
							["Aletta anteriore", panels.frontFlap],
							["Aletta posteriore", panels.backFlap],
						].map(([label, path]) => (
							<figure key={path} className="mx-auto w-full max-w-[345px]">
								<figcaption className="mb-2 text-sm font-bold">{label}</figcaption>
								<img
									src={asset(path)}
									alt={label + " di Il Giorno dopo Oggi"}
									width={700}
									height={1505}
									className="block h-auto w-full rounded-lg"
								/>
							</figure>
						))}
					</div>
				</div>
			</PageDialogContent>
		</Dialog>
	);
}

export default function BookPreview({ title, panels }) {
	const [angle, setAngle] = useState({ pitch: -8, yaw: 22 });
	const [open, setOpen] = useState(false);
	const [dragging, setDragging] = useState(false);
	const drag = useRef(null);

	const showView = (yaw) => {
		setAngle((current) => ({
			pitch: 0,
			yaw: yaw + 360 * Math.round((current.yaw - yaw) / 360),
		}));
	};

	const startDrag = (event) => {
		if (!event.isPrimary || event.button !== 0) return;
		const touch = event.pointerType === "touch";
		if (touch && !event.target.matches(".book-touch-area")) return;
		drag.current = {
			id: event.pointerId,
			x: event.clientX,
			y: event.clientY,
			touch,
		};
		event.currentTarget.setPointerCapture(event.pointerId);
		setDragging(true);
	};

	const moveDrag = (event) => {
		const start = drag.current;
		if (start?.id !== event.pointerId) return;
		const dx = event.clientX - start.x;
		const dy = event.clientY - start.y;
		start.x = event.clientX;
		start.y = event.clientY;

		const pitchLimit = start.touch ? 78 : 35;
		const pitchStep = dy * (start.touch ? 0.85 : 0.4);
		const yawStep = dx * (start.touch ? 1.05 : 0.7);
		setAngle((current) => ({
			pitch: Math.max(-pitchLimit, Math.min(pitchLimit, current.pitch - pitchStep)),
			yaw: current.yaw + yawStep,
		}));
	};

	const stopDrag = (event) => {
		if (drag.current?.id !== event.pointerId) return;
		drag.current = null;
		setDragging(false);
	};

	return (
		<div
			data-testid="libro-preview-3d"
			className="book-preview rounded-3xl bg-[#F3EFEA] pb-5"
			data-flaps-open={open}
		>
			<div
				className="book-viewport"
				role="img"
				aria-label={`Anteprima tridimensionale di ${title}`}
				data-testid="libro-viewport"
				data-dragging={dragging}
				onPointerDown={startDrag}
				onPointerMove={moveDrag}
				onPointerUp={stopDrag}
				onPointerCancel={stopDrag}
				onLostPointerCapture={stopDrag}
			>
				<div className="book-touch-area" aria-hidden="true" />
				<div
					className="book-scene"
					aria-hidden="true"
					style={{
						"--book-pitch": `${angle.pitch}deg`,
						"--book-yaw": `${angle.yaw}deg`,
					}}
				>
					<div className="book-volume">
						<div className="book-cover book-cover-front">
							<img className="book-art" src={asset(panels.front)} alt="" draggable={false} />
							<div className="book-flap">
								<img className="book-art" src={asset(panels.frontFlap)} alt="" draggable={false} />
							</div>
						</div>
						<div className="book-cover book-cover-back">
							<img className="book-art" src={asset(panels.back)} alt="" draggable={false} />
							<div className="book-flap">
								<img className="book-art" src={asset(panels.backFlap)} alt="" draggable={false} />
							</div>
						</div>
						<img className="book-spine book-art" src={asset(panels.spine)} alt="" draggable={false} />
						<div className="book-page-edge book-page-edge-side" />
						<div className="book-page-edge book-page-edge-top" />
						<div className="book-page-edge book-page-edge-bottom" />
					</div>
				</div>
			</div>
			<p className="px-4 text-center text-sm text-[#5A5960]">
				Trascina il libro in qualsiasi direzione per ruotarlo.
			</p>
			<div className="mt-4 flex flex-wrap justify-center gap-2 px-4">
				{VIEWS.map(([label, yaw]) => (
					<button key={label} type="button" onClick={() => showView(yaw)} className={controlClass}>
						{label}
					</button>
				))}
			</div>
			<div className="mt-2 flex flex-wrap justify-center gap-2 px-4">
				<button
					type="button"
					aria-expanded={open}
					onClick={() => {
						if (!open) showView(0);
						setOpen(!open);
					}}
					className={controlClass}
				>
					{open ? "Chiudi le alette" : "Apri le alette"}
				</button>
				{open && <FlapDetails panels={panels} />}
			</div>
		</div>
	);
}
