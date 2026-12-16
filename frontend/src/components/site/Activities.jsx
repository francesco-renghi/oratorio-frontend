import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { sectionPath } from "@/lib/nav";
import { controlFocus } from "./InternalPage";
import { Reveal, Eyebrow } from "./Reveal";
import { ACTIVITIES, asset, unsplashSrcSet } from "@/lib/content";
import { thumbImage } from "@/lib/thumbs.mjs";

// Foto di Unsplash (indirizzo completo) o caricata nel sito (versioni ridotte create in build).
const cardImage = (img) =>
	/^https?:/.test(img) ? { src: img, srcSet: unsplashSrcSet(img) } : thumbImage(img, "photo", asset);

const Card = ({ a, i, reducedMotion }) => (
	<motion.article
		data-testid={`activity-card-${a.key}`}
		initial={reducedMotion ? false : { opacity: 0, y: 50 }}
		whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
		viewport={{ once: true, amount: 0.12 }}
		transition={{
			duration: 0.9,
			delay: (i % 3) * 0.08,
			ease: [0.16, 1, 0.3, 1],
		}}
		className={`group relative overflow-hidden rounded-3xl text-left bg-[#19191B] min-h-[340px] ${i === 0 ? "md:min-h-0" : ""} ${a.span}`}
	>
		<img
			{...cardImage(a.img)}
			sizes={i === 0 ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 42vw, 100vw"}
			alt={a.alt ?? ""}
			style={a.imgPosition ? { objectPosition: a.imgPosition } : undefined}
			loading="lazy"
			decoding="async"
			className="absolute inset-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:[transition-duration:1.2s] ease-out motion-safe:group-hover:scale-110"
		/>
		<div className="absolute inset-0 bg-gradient-to-t from-[#19191B] via-[#19191B]/40 to-transparent" />
		<div
			className="absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 motion-safe:transition-transform duration-500 group-hover:scale-x-100"
			style={{ background: a.color }}
		/>
		<div className="relative h-full flex flex-col justify-between p-6 lg:p-8 text-white">
			<div>
				<span
					className="rounded-full px-3 py-1 text-[11px] font-mono uppercase tracking-[0.15em] font-bold text-[#19191B]"
					style={{
						background: a.color === "#D60B52" ? "#fff" : a.color,
					}}
				>
					{a.tag}
				</span>
			</div>
			<div className="mt-24">
				<h3
					className={`font-display font-extrabold tracking-[-0.03em] leading-none break-words ${i === 0 ? "text-5xl md:text-7xl" : "text-3xl md:text-4xl"}`}
				>
					{a.title}
				</h3>
				<p className="mt-3 max-w-md text-white/85">{a.text}</p>
			</div>
		</div>
	</motion.article>
);

export const Activities = () => {
	const reducedMotion = useReducedMotion();
	return (
		<section
			id="attivita"
			data-testid="activities-section"
			className="py-24 md:py-36 bg-white border-t border-[#E7E2DA]"
		>
			<div className="mx-auto max-w-[1400px] px-5 md:px-10">
				<div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
					<div>
						<Reveal>
							<Eyebrow color="#009FE3" textColor="var(--site-text-blue)">Attività</Eyebrow>
						</Reveal>
						<Reveal delay={0.1}>
							<h2 className="mt-6 font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-4xl sm:text-5xl lg:text-6xl max-w-3xl">
								Sei strade,{" "}
								<span className="font-serif italic font-normal text-[color:var(--site-text-blue)]">
									un solo cortile.
								</span>
							</h2>
						</Reveal>
					</div>
					<Reveal delay={0.2}>
						<p className="max-w-sm text-[#5A5960]">
							Per orari e modalità di partecipazione scrivici dalla
							sezione{" "}
							<Link
								to={sectionPath("contatti")}
								className={`rounded-sm font-semibold text-[color:var(--site-text-blue)] underline underline-offset-4 hover:text-[#19191B] ${controlFocus}`}
							>
								Contatti
							</Link>.
						</p>
					</Reveal>
				</div>
				<div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12 md:auto-rows-[minmax(340px,auto)] lg:gap-8">
					{ACTIVITIES.map((a, i) => (
						<Card key={a.key} a={a} i={i} reducedMotion={reducedMotion} />
					))}
				</div>
			</div>
		</section>
	);
};
