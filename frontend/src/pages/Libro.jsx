import BookPreview from "@/components/site/BookPreview";
import BookReader from "@/components/site/BookReader";
import { TitlePeriod } from "@/components/site/TitlePeriod";
import {
  PageHeading,
  PageReveal,
  pageContainer,
  pageLead,
  pageTop,
} from "@/components/site/InternalPage";
import {
  ContactLinks,
  MediaGallery,
  TextSection,
  Zoomable,
} from "@/components/site/Editorial";
import { LIBRO } from "@/data/libro";
import { usePageMeta } from "@/lib/meta";

export default function Libro() {
  usePageMeta(
    `Il Nostro Libro: ${LIBRO.title}`,
    `«${LIBRO.title}» di ${LIBRO.author}. Un libro che nasce dalla nostra comunità, dedicato a chi promette ancora il «domani».`,
  );
  const hasPreview = Boolean(LIBRO.coverPanels || LIBRO.cover);
  const hasExcerpt = LIBRO.excerpt.length > 0;
  const editorialTextColor = LIBRO.coverShadowColor;
  return (
    <div data-testid="libro-page">
      <section className={`${pageTop} pb-16 md:pb-24`}>
        <div
          className={`${pageContainer} grid items-center gap-10 lg:grid-cols-12 lg:gap-12`}
        >
          <div
            className={
              hasPreview ? "min-w-0 lg:col-span-7" : "min-w-0 lg:col-span-9"
            }
          >
            <PageHeading eyebrow="Editoria" color={editorialTextColor}>
              Il Nostro Libro
              <TitlePeriod color={LIBRO.coverShadowColor} />
            </PageHeading>
            <PageReveal delay={0.2}>
              <h2
                data-testid="libro-title"
                className="mt-8 break-words font-serif text-5xl italic leading-[0.95] sm:text-6xl lg:text-7xl"
                style={{ color: editorialTextColor }}
              >
                {LIBRO.title}
              </h2>
              <p
                data-testid="libro-author"
                className="mt-5 font-mono text-xs uppercase tracking-[0.25em] font-bold text-[#19191B]"
              >
                di {LIBRO.author}
              </p>
              <p className={`mt-6 ${pageLead}`}>{LIBRO.tagline}</p>
              {hasExcerpt && <BookReader pages={LIBRO.excerpt} />}
              <ContactLinks
                email={LIBRO.email}
                instagram={LIBRO.instagram}
                hoverColor={LIBRO.editorialColor}
                hoverTextColor={editorialTextColor}
                testid="libro"
              />
            </PageReveal>
          </div>
          {hasPreview && (
            <PageReveal
              delay={0.15}
              className="min-w-0 lg:col-span-5 lg:w-full lg:max-w-[430px] lg:justify-self-center"
            >
              {LIBRO.coverPanels ? (
                <BookPreview title={LIBRO.title} panels={LIBRO.coverPanels} />
              ) : (
                <Zoomable
                  internal
                  testid="libro-cover"
                  src={LIBRO.cover}
                  alt={`Copertina di ${LIBRO.title}`}
                  color={LIBRO.coverShadowColor}
                />
              )}
            </PageReveal>
          )}
        </div>
      </section>
      <TextSection
        testid="libro-storia"
        eyebrow="Il libro"
        title="La storia"
        paragraphs={LIBRO.storia}
        color={editorialTextColor}
      />
      <TextSection
        testid="libro-progetto"
        eyebrow="Dietro le pagine"
        title="Il progetto"
        paragraphs={LIBRO.progetto}
        color={editorialTextColor}
      />
      <MediaGallery
        testid="libro-gallery"
        title="Galleria"
        items={LIBRO.gallery}
      />
    </div>
  );
}
