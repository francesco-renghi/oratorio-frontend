import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";
import { Reveal, Eyebrow } from "@/components/site/Reveal";
import { ProductionDates } from "@/components/site/ProductionDates";
import {
	ContactLinks,
	MediaGallery,
	TextSection,
	Zoomable,
} from "@/components/site/Editorial";
import { PRODUCTIONS } from "@/data/teatro";

const BackLink = () => (
	<Link
		to="/teatro"
		data-testid="production-back-link"
		className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] font-bold text-[#5A5960] hover:text-[#19191B] transition-colors"
	>
		<ArrowLeft className="h-4 w-4" /> Teatro
	</Link>
);

const People = ({ group }) =>
	group.people.length > 0 && (
		<section className="py-14 md:py-20 border-t border-[#E7E2DA]">
			<div className="mx-auto max-w-[1400px] px-5 md:px-10">
				<Reveal>
					<h2 className="font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-3xl sm:text-4xl lg:text-5xl">
						{group.title}
					</h2>
				</Reveal>
				<ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
					{group.people.map((p) => (
						<li
							key={`${p.name}-${p.role}`}
							className="border-b border-[#E7E2DA] py-4"
						>
							<p className="font-semibold text-[#19191B]">
								{p.name}
							</p>
							{p.role && (
								<p className="text-sm text-[#5A5960]">
									{p.role}
								</p>
							)}
						</li>
					))}
				</ul>
			</div>
		</section>
	);

const Videos = ({ videos }) =>
	videos.length > 0 && (
		<section
			data-testid="production-videos"
			className="py-14 md:py-20 border-t border-[#E7E2DA]"
		>
			<div className="mx-auto max-w-[1400px] px-5 md:px-10">
				<Reveal>
					<h2 className="font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-3xl sm:text-4xl lg:text-5xl">
						Video
					</h2>
				</Reveal>
				<div className="mt-10 flex flex-wrap gap-3">
					{videos.map((v) => (
						<a
							key={v.url}
							href={v.url}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 rounded-full border-2 border-[#19191B] px-6 py-3 font-bold transition-colors duration-300 hover:bg-[#009FE3] hover:border-[#009FE3]"
						>
							<Play className="h-4 w-4" /> {v.title}
						</a>
					))}
				</div>
			</div>
		</section>
	);

export default function Produzione() {
	const { slug } = useParams();
	const p = PRODUCTIONS.find((x) => x.slug === slug);

	if (!p) {
		return (
			<section
				data-testid="production-not-found"
				className="pt-36 md:pt-44 pb-24 mx-auto max-w-[1400px] px-5 md:px-10"
			>
				<BackLink />
				<h1 className="mt-8 font-display font-extrabold tracking-[-0.03em] text-4xl sm:text-5xl">
					Pagina non trovata
				</h1>
			</section>
		);
	}

	const hasBody =
		Boolean(p.performances?.length) ||
		p.sections.some((s) => s.paragraphs.length) ||
		p.groups.some((g) => g.people.length) ||
		p.gallery.length > 0 ||
		p.videos.length > 0;

	return (
		<div data-testid={`production-page-${p.slug}`}>
			<section className="pt-36 md:pt-44 lg:pt-28 pb-16 md:pb-24 lg:pb-14">
				<div className="mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-12 gap-12 items-center lg:items-start">
					<div
						className={p.image ? "lg:col-span-7" : "lg:col-span-9"}
					>
						<Reveal>
							<BackLink />
						</Reveal>
						<Reveal delay={0.05}>
							<div className="mt-8">
								<Eyebrow color={p.color}>Teatro</Eyebrow>
							</div>
						</Reveal>
						<Reveal delay={0.1}>
							<h1
								data-testid="production-title"
								className="mt-6 font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-4xl sm:text-5xl lg:text-6xl"
							>
								{p.title}
							</h1>
						</Reveal>
						<Reveal delay={0.2}>
							{p.summary && (
								<p className="mt-8 max-w-xl text-base md:text-lg text-[#5A5960] leading-relaxed">
									{p.summary}
								</p>
							)}
							{!hasBody && (
								<p
									data-testid="production-pending"
									className="mt-8 max-w-xl text-base md:text-lg text-[#5A5960] leading-relaxed"
								>
									La sinossi e i materiali dello spettacolo
									saranno pubblicati qui.
								</p>
							)}
							{p.link && (
								<a
									data-testid="production-external-link"
									href={p.link.url}
									target="_blank"
									rel="noopener noreferrer"
									className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#19191B] text-white pl-6 pr-2 py-2 font-bold transition-transform duration-300 hover:-translate-y-0.5 active:scale-95"
								>
									{p.link.label}
									<span
										className="h-10 w-10 rounded-full grid place-items-center text-[#19191B] transition-transform duration-500 group-hover:rotate-45"
										style={{ background: p.color }}
									>
										<ArrowUpRight className="h-4 w-4" />
									</span>
								</a>
							)}
							<ContactLinks
								email={p.email}
								instagram={p.instagram}
								testid="production"
							/>
						</Reveal>
					</div>
					{p.image && (
						<Reveal delay={0.15} className="lg:col-span-5 lg:w-full lg:max-w-[340px] lg:justify-self-center">
							<Zoomable
								testid="production-poster"
								src={p.image}
								alt={`Locandina di ${p.title}`}
								color={p.color}
							/>
						</Reveal>
					)}
				</div>
			</section>
			<ProductionDates performances={p.performances} color={p.color} />
			{p.sections.map((s) => (
				<TextSection
					key={s.title}
					title={s.title}
					paragraphs={s.paragraphs}
					list={s.list}
					stats={s.stats}
					color={p.color}
				/>
			))}
			{p.groups.map((g) => (
				<People key={g.title} group={g} />
			))}
			<MediaGallery
				testid="production-gallery"
				title="Foto"
				items={p.gallery}
			/>
			<Videos videos={p.videos} />
		</div>
	);
}
