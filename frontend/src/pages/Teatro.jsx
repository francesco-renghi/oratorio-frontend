import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHeading, PageReveal, controlFocus, pageContainer, pageLead, pageTop } from "@/components/site/InternalPage";
import { asset } from "@/lib/content";
import { PRODUCTIONS, TEATRO_INTRO, TEATRO_TEASER } from "@/data/teatro";
import { usePageMeta } from "@/lib/meta";
import { teatroMeta } from "@/lib/page-meta.mjs";

const Card = ({ p }) => (
	<Link
		to={`/teatro/${p.slug}`}
		data-testid={`production-card-${p.slug}`}
		className={`group grid h-full items-center gap-6 rounded-3xl border-2 border-[#19191B] bg-white p-5 transition-transform duration-300 motion-safe:hover:-translate-y-1 motion-reduce:transition-none sm:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-8 md:p-8 ${controlFocus}`}
		style={{ boxShadow: `12px 12px 0 ${p.color}` }}
	>
		<div className="min-w-0">
			<h2 className="break-words font-display text-2xl font-extrabold tracking-tight md:text-3xl">
				{p.title}
			</h2>
			{p.summary && (
				<p className="mt-4 leading-relaxed text-[#5A5960]">
					{p.summary}
				</p>
			)}
			<p className="mt-6 inline-flex items-center gap-2 font-bold text-[#19191B]">
				Scopri lo spettacolo{" "}
				<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1 motion-reduce:transition-none" />
			</p>
		</div>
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
	</Link>
);

export default function Teatro() {
	const meta = teatroMeta(TEATRO_TEASER);
	usePageMeta(meta.title, meta.description);
	return (
		<div data-testid="teatro-page">
			<section className={`${pageTop} pb-12 md:pb-16`}>
				<div id="teatro-palcoscenico" className={pageContainer}>
					<PageHeading eyebrow="Palcoscenico" color="#F39200" withPeriod>
						Teatro
					</PageHeading>
					<PageReveal
						delay={0.2}
						className={`mt-8 space-y-4 ${pageLead}`}
					>
						{TEATRO_INTRO.map((p) => (
							<p key={p}>{p}</p>
						))}
					</PageReveal>
				</div>
			</section>
			<section className="pb-24 md:pb-36">
				<div className={`${pageContainer} grid gap-10 xl:grid-cols-2`}>
					{PRODUCTIONS.map((p, i) => (
						<PageReveal key={p.slug} delay={0.1 * (i % 2)} className="min-w-0 pr-3">
							<Card p={p} />
						</PageReveal>
					))}
				</div>
			</section>
		</div>
	);
}
