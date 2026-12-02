import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal, Eyebrow } from "@/components/site/Reveal";
import { asset } from "@/lib/content";
import { PRODUCTIONS, TEATRO_INTRO } from "@/data/teatro";

const Card = ({ p }) => (
	<Link
		to={`/teatro/${p.slug}`}
		data-testid={`production-card-${p.slug}`}
		className="group grid sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-6 md:gap-8 items-center h-full rounded-3xl border-2 border-[#19191B] bg-white p-5 md:p-8 transition-transform duration-300 hover:-translate-y-1"
		style={{ boxShadow: `12px 12px 0 ${p.color}` }}
	>
		{p.image ? (
			<img
				data-testid={`production-poster-${p.slug}`}
				src={asset(p.image)}
				width={p.posterSize?.width}
				height={p.posterSize?.height}
				alt={`Locandina di ${p.title}`}
				loading="lazy"
				className="h-auto w-full max-w-[320px] mx-auto rounded-md border-2 border-[#19191B]"
			/>
		) : (
			<div
				className="aspect-[3/4] rounded-md grid place-items-center p-6 text-center font-serif italic text-3xl text-[#19191B]"
				style={{ background: p.color }}
			>
				{p.title}
			</div>
		)}
		<div>
			<h2 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight">
				{p.title}
			</h2>
			{p.summary && (
				<p className="mt-4 text-[#5A5960] leading-relaxed">
					{p.summary}
				</p>
			)}
			<p className="mt-6 inline-flex items-center gap-2 font-bold text-[#19191B]">
				Scopri lo spettacolo{" "}
				<ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
			</p>
		</div>
	</Link>
);

export default function Teatro() {
	return (
		<div data-testid="teatro-page">
			<section className="pt-36 md:pt-44 pb-12 md:pb-16">
				<div id="teatro-palcoscenico" className="mx-auto max-w-[1400px] px-5 md:px-10">
					<Eyebrow color="#F39200">Palcoscenico</Eyebrow>
					<Reveal delay={0.1}>
						<h1 className="mt-6 font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-4xl sm:text-5xl lg:text-6xl">
							Teatro<span className="text-[#F39200]">.</span>
						</h1>
					</Reveal>
					<Reveal
						delay={0.2}
						className="mt-8 max-w-2xl space-y-4 text-base md:text-lg text-[#5A5960] leading-relaxed"
					>
						{TEATRO_INTRO.map((p) => (
							<p key={p}>{p}</p>
						))}
					</Reveal>
				</div>
			</section>
			<section className="pb-24 md:pb-36">
				<div className="mx-auto max-w-[1400px] px-5 md:px-10 grid xl:grid-cols-2 gap-10">
					{PRODUCTIONS.map((p, i) => (
						<Reveal key={p.slug} delay={0.1 * (i % 2)}>
							<Card p={p} />
						</Reveal>
					))}
				</div>
			</section>
		</div>
	);
}
