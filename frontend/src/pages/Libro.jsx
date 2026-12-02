import BookPreview from "@/components/site/BookPreview";
import BookReader from "@/components/site/BookReader";
import { Reveal, Eyebrow } from "@/components/site/Reveal";
import {
	ContactLinks,
	MediaGallery,
	TextSection,
	Zoomable,
} from "@/components/site/Editorial";
import { LIBRO } from "@/data/libro";

export default function Libro() {
	const hasPreview = Boolean(LIBRO.coverPanels || LIBRO.cover);
	const hasExcerpt = LIBRO.excerpt.length > 0;
	return (
		<div data-testid="libro-page">
			<section className="pt-36 md:pt-44 pb-16 md:pb-24">
				<div className="mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-12 gap-12 items-center">
					{hasPreview && (
						<Reveal className="min-w-0 lg:col-span-4">
							{LIBRO.coverPanels ? (
								<BookPreview title={LIBRO.title} panels={LIBRO.coverPanels} />
							) : (
								<Zoomable
									testid="libro-cover"
									src={LIBRO.cover}
									alt={`Copertina di ${LIBRO.title}`}
									color={LIBRO.coverShadowColor}
								/>
							)}
						</Reveal>
					)}
					<div
						className={
							hasPreview
								? "lg:col-span-7 lg:col-start-6"
								: "lg:col-span-9"
						}
					>
						<Reveal>
							<Eyebrow color="#009FE3">Editoria</Eyebrow>
						</Reveal>
						<Reveal delay={0.1}>
							<h1 className="mt-6 font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-4xl sm:text-5xl lg:text-6xl">
								Il Nostro Libro
							</h1>
						</Reveal>
						<Reveal delay={0.2}>
							<p
								data-testid="libro-title"
								className="mt-10 font-serif italic text-5xl sm:text-6xl lg:text-7xl leading-[0.95] text-[#009FE3]"
							>
								{LIBRO.title}
							</p>
							<p
								data-testid="libro-author"
								className="mt-5 font-mono text-xs uppercase tracking-[0.25em] font-bold text-[#19191B]"
							>
								di {LIBRO.author}
							</p>
							<p className="mt-6 max-w-xl text-base md:text-lg text-[#5A5960] leading-relaxed">
								{LIBRO.tagline}
							</p>
							{hasExcerpt && <BookReader pages={LIBRO.excerpt} />}
							<ContactLinks
								email={LIBRO.email}
								instagram={LIBRO.instagram}
								testid="libro"
							/>
						</Reveal>
					</div>
				</div>
			</section>
			<TextSection
				testid="libro-storia"
				eyebrow="Il libro"
				title="La storia"
				paragraphs={LIBRO.storia}
				color="#D60B52"
			/>
			<TextSection
				testid="libro-progetto"
				eyebrow="Dietro le pagine"
				title="Il progetto"
				paragraphs={LIBRO.progetto}
				color="#F39200"
			/>
			<MediaGallery
				testid="libro-gallery"
				title="Galleria"
				items={LIBRO.gallery}
			/>
		</div>
	);
}
