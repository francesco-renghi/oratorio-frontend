import { useState } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Reveal, Eyebrow } from "./Reveal";
import { GALLERY } from "@/lib/content";

export const Gallery = () => {
	const [active, setActive] = useState(null);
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
							onClick={() => setActive(g)}
							initial={{ opacity: 0, scale: 0.94 }}
							whileInView={{ opacity: 1, scale: 1 }}
							viewport={{ once: true, amount: 0.12 }}
							transition={{
								duration: 0.9,
								delay: (i % 4) * 0.07,
								ease: [0.16, 1, 0.3, 1],
							}}
							className={`group relative overflow-hidden rounded-2xl bg-[#2a2a2e] ${g.cls}`}
						>
							<img
								src={g.src}
								alt={g.alt}
								loading="lazy"
								className="absolute inset-0 h-full w-full object-cover grayscale-[40%] transition-[transform,filter] duration-[1.1s] group-hover:scale-105 group-hover:grayscale-0"
							/>
							<span className="absolute left-4 bottom-4 rounded-full bg-[#FAF8F5] text-[#19191B] px-3 py-1 text-xs font-semibold opacity-0 translate-y-2 transition-[opacity,transform] duration-500 group-hover:opacity-100 group-hover:translate-y-0">
								{g.alt}
							</span>
						</motion.button>
					))}
				</div>
				<p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
					Foto segnaposto — presto le immagini delle nostre attività.
				</p>
			</div>
			<Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
				<DialogContent
					data-testid="gallery-lightbox"
					className="max-w-5xl p-0 overflow-hidden bg-[#19191B] border-0 rounded-2xl"
				>
					<DialogTitle className="sr-only">{active?.alt}</DialogTitle>
					{active && (
						<img
							src={active.src}
							alt={active.alt}
							className="w-full max-h-[80vh] object-contain"
						/>
					)}
				</DialogContent>
			</Dialog>
		</section>
	);
};
