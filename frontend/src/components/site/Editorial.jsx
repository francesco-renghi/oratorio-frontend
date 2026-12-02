import { useState } from "react";
import { Instagram, Mail, ZoomIn } from "lucide-react";
import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Reveal, Eyebrow } from "./Reveal";
import { asset } from "@/lib/content";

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
}) => (
	<Dialog>
		<DialogTrigger asChild>
			<button
				type="button"
				data-testid={testid}
				aria-label={`Ingrandisci: ${alt}`}
				className="group relative block w-full max-w-[380px] mx-auto cursor-zoom-in"
			>
				<img
					src={asset(src)}
					alt={alt}
					width={width}
					height={height}
					loading={loading}
					className="h-auto w-full rounded-md border-2 border-[#19191B] transition-transform duration-300 group-hover:-translate-y-1"
					style={{ boxShadow: `${shadowOffset}px ${shadowOffset}px 0 ${color}` }}
				/>
				<span className="absolute bottom-3 right-3 h-10 w-10 rounded-full bg-[#19191B] text-white grid place-items-center">
					<ZoomIn className="h-4 w-4" />
				</span>
			</button>
		</DialogTrigger>
		<DialogContent
			data-testid={`${testid}-lightbox`}
			aria-describedby={undefined}
			className="w-auto max-w-[94vw] p-0 overflow-hidden bg-[#19191B] border-0 rounded-xl"
		>
			<DialogTitle className="sr-only">{alt}</DialogTitle>
			<img
				src={asset(src)}
				alt={alt}
				className="block h-auto w-auto max-h-[88vh] max-w-[94vw]"
			/>
		</DialogContent>
	</Dialog>
);

const lineLink =
	"inline-flex items-center gap-2 font-semibold text-[#19191B] underline decoration-2 underline-offset-4 hover:text-[#D60B52] transition-colors break-all";

// Recapiti dedicati (email e Instagram): compaiono solo se compilati.
export const ContactLinks = ({ email, instagram, testid }) =>
	(email || instagram) && (
		<div className="mt-6 flex flex-col gap-2 text-sm">
			{email && (
				<a
					data-testid={`${testid}-email-link`}
					href={`mailto:${email}`}
					className={lineLink}
				>
					<Mail className="h-4 w-4 shrink-0" /> {email}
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
					<Instagram className="h-4 w-4 shrink-0" /> Instagram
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
			<div className="mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-12 gap-8">
				<div className="lg:col-span-4">
					{eyebrow && (
						<Reveal>
							<Eyebrow color={color}>{eyebrow}</Eyebrow>
						</Reveal>
					)}
					<Reveal delay={0.1}>
						<h2 className="mt-5 font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-3xl sm:text-4xl lg:text-5xl">
							{title}
						</h2>
					</Reveal>
				</div>
				<Reveal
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
				</Reveal>
			</div>
		</section>
	);

// Galleria con ingrandimento: non compare finché non ha immagini.
export const MediaGallery = ({ title, items, testid }) => {
	const [active, setActive] = useState(null);
	if (items.length === 0) return null;
	return (
		<section
			data-testid={testid}
			className="py-14 md:py-20 border-t border-[#E7E2DA]"
		>
			<div className="mx-auto max-w-[1400px] px-5 md:px-10">
				<Reveal>
					<h2 className="font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-3xl sm:text-4xl lg:text-5xl">
						{title}
					</h2>
				</Reveal>
				<div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
					{items.map((g, i) => (
						<button
							key={g.src}
							type="button"
							data-testid={`${testid}-item-${i}`}
							onClick={() => setActive(g)}
							className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F3EFEA]"
							aria-label={`Ingrandisci: ${g.alt}`}
						>
							<img
								src={asset(g.src)}
								alt={g.alt}
								loading="lazy"
								className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.1s] group-hover:scale-105"
							/>
						</button>
					))}
				</div>
			</div>
			<Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
				<DialogContent
					data-testid={`${testid}-lightbox`}
					className="max-w-5xl p-0 overflow-hidden bg-[#19191B] border-0 rounded-2xl"
				>
					<DialogTitle className="sr-only">{active?.alt}</DialogTitle>
					{active && (
						<img
							src={asset(active.src)}
							alt={active.alt}
							className="w-full max-h-[80vh] object-contain"
						/>
					)}
				</DialogContent>
			</Dialog>
		</section>
	);
};
