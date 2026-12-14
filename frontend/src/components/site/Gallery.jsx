import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Dialog, DialogTitle } from "@/components/ui/dialog";
import { controlFocus, ImageDialogContent } from "./InternalPage";
import { Reveal, Eyebrow } from "./Reveal";
import { GALLERY, asset, unsplashSrcSet } from "@/lib/content";
import { thumbImage } from "@/lib/thumbs.mjs";

// Foto caricate nel sito: versioni ridotte create durante la build. Foto esterne: versioni di Unsplash.
const photo = (src) => /^https?:/.test(src) ? { src, srcSet: unsplashSrcSet(src) } : thumbImage(src, "photo", asset);

export const Gallery = () => {
	const [active, setActive] = useState(null);
	const opener = useRef(null);
	const reducedMotion = useReducedMotion();
	return (
		<section
			id="galleria"
			data-testid="gallery-section"
			className="py-24 md:py-36 bg-[#19191B] text-[#FAF8F5]"
		>
			<div className="mx-auto max-w-[1400px] px-5 md:px-10">
				<Reveal>
					<Eyebrow color="#F39200">Galleria</Eyebrow>
				</Reveal>
				<Reveal delay={0.1}>
					<h2 className="mt-6 font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-4xl sm:text-5xl lg:text-6xl max-w-3xl">
						Momenti{" "}
						<span className="font-serif italic font-normal text-[#009FE3]">
							da ricordare.
						</span>
					</h2>
				</Reveal>
				<div className="mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[260px] gap-4">
					{GALLERY.map((g, i) => (
						<motion.button
							key={g.src}
							type="button"
							data-testid={`gallery-item-${i}`}
							aria-haspopup="dialog"
							aria-label={`Ingrandisci: ${g.alt}`}
							onClick={(event) => {
								opener.current = event.currentTarget;
								setActive(g);
							}}
							initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
							whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
							viewport={{ once: true, amount: 0.12 }}
							transition={{
								duration: 0.9,
								delay: (i % 4) * 0.07,
								ease: [0.16, 1, 0.3, 1],
							}}
							className={`group relative cursor-pointer overflow-hidden rounded-2xl bg-[#2a2a2e] focus-visible:outline-[#FAF8F5] focus-visible:!transform-none focus-visible:!opacity-100 ${controlFocus} ${g.cls}`}
						>
							<img
								{...photo(g.src)}
								sizes={g.cls.includes("col-span-2") ? "(min-width: 768px) 50vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 768px) 25vw, (min-width: 640px) 50vw, 100vw"}
								alt={g.alt}
								style={g.position ? { objectPosition: g.position } : undefined}
								loading="lazy"
								decoding="async"
								className="absolute inset-0 h-full w-full object-cover grayscale-[40%] motion-safe:transition-[transform,filter] motion-safe:[transition-duration:1.1s] motion-safe:group-hover:scale-105 group-hover:grayscale-0 group-focus-visible:grayscale-0"
							/>
							<span aria-hidden="true" className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] rounded-full bg-[#FAF8F5] px-3 py-1 text-xs font-semibold text-[#19191B] opacity-0 [@media(hover:none)]:!opacity-100 [@media(hover:none)]:!translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:translate-y-2 motion-safe:transition-[opacity,transform] motion-safe:duration-500 motion-safe:group-hover:translate-y-0 motion-safe:group-focus-visible:translate-y-0">
								{g.caption ?? g.alt}
							</span>
						</motion.button>
					))}
				</div>
			</div>
			<Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
				<ImageDialogContent
					data-testid="gallery-lightbox"
					onCloseAutoFocus={(event) => {
						event.preventDefault();
						opener.current?.focus({ preventScroll: true });
					}}
				>
					<DialogTitle className="sr-only">{active?.alt}</DialogTitle>
					{active && (
						<img
							{...photo(active.src)}
							sizes="(min-width: 1024px) 1024px, 100vw"
							alt={active.alt}
							className="w-full max-h-[80vh] object-contain"
						/>
					)}
				</ImageDialogContent>
			</Dialog>
		</section>
	);
};
