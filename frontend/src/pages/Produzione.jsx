import { useParams } from "react-router-dom";
import { ArrowUpRight, Play } from "lucide-react";
import {
  PageBackLink,
  PageHeading,
  PageReveal,
  controlFocus,
  outlineAction,
  pageContainer,
  pageLead,
  pageTitle,
  pageTop,
  sectionTitle,
} from "@/components/site/InternalPage";
import { ProductionDates } from "@/components/site/ProductionDates";
import { ProductionPhotoCards } from "@/components/site/ProductionPhotoCards";
import { Eyebrow } from "@/components/site/Reveal";
import {
  ContactLinks,
  MediaGallery,
  TextSection,
  Zoomable,
} from "@/components/site/Editorial";
import { PRODUCTIONS, TEATRO_TEASER } from "@/data/teatro";
import { usePageMeta } from "@/lib/meta";
import { productionMeta } from "@/lib/page-meta.mjs";
import { cn } from "@/lib/utils";

const BackLink = () => (
  <PageBackLink to="/teatro" data-testid="production-back-link">
    Teatro
  </PageBackLink>
);

const People = ({ group }) =>
  group.people.length > 0 && (
    <section className="py-14 md:py-20 border-t border-[#E7E2DA]">
      <div className={pageContainer}>
        <PageReveal>
          <h2 className={sectionTitle}>{group.title}</h2>
        </PageReveal>
        <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
          {group.people.map((p) => (
            <li
              key={`${p.name}-${p.role}`}
              className="border-b border-[#E7E2DA] py-4"
            >
              <p className="font-semibold text-[#19191B]">{p.name}</p>
              {p.role && <p className="text-sm text-[#5A5960]">{p.role}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );

const Videos = ({ videos, eyebrow, color }) =>
  videos.length > 0 && (
    <section
      data-testid="production-videos"
      className="py-14 md:py-20 border-t border-[#E7E2DA]"
    >
      <div className={`${pageContainer} grid gap-8 lg:grid-cols-12`}>
        <PageReveal className="lg:col-span-4">
          {eyebrow && (
            <div className="mb-4">
              <Eyebrow color={color}>{eyebrow}</Eyebrow>
            </div>
          )}
          <h2 className={sectionTitle}>Video</h2>
        </PageReveal>
        <div className="grid min-w-0 gap-6 lg:col-span-7 lg:col-start-6">
          {videos.map((v) => (
            <div key={v.url} className="rounded-2xl border border-[#E7E2DA] bg-white p-5 sm:p-8">
              <h3 className="font-display text-xl font-extrabold">{v.title}</h3>
              <p className="mt-2 text-[#5A5960]">Il video si apre su YouTube in una nuova scheda.</p>
              <a
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  outlineAction,
                  controlFocus,
                  "mt-5 hover:border-[#FF0033] hover:bg-[#FF0033] hover:text-white",
                )}
              >
                <Play aria-hidden="true" className="h-4 w-4 shrink-0" /> Guarda su YouTube
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

export default function Produzione() {
  const { slug } = useParams();
  const p = PRODUCTIONS.find((x) => x.slug === slug);
  const meta = p
    ? productionMeta(p, TEATRO_TEASER)
    : { title: "Pagina non trovata", description: TEATRO_TEASER };
  usePageMeta(meta.title, meta.description);

  if (!p) {
    return (
      <section
        data-testid="production-not-found"
        className={`${pageContainer} ${pageTop} pb-24`}
      >
        <BackLink />
        <h1 className={`mt-6 ${pageTitle}`}>Pagina non trovata</h1>
      </section>
    );
  }

  const accent =
    p.titleAccent && p.title.endsWith(p.titleAccent) ? p.titleAccent : null;
  const editorialColor = p.editorialColor ?? p.color;
  const hasGallery = p.galleryVisible !== false && p.gallery.length > 0;
  const hasBody =
    Boolean(p.performances?.length) ||
    p.sections.some((s) => s.paragraphs.length) ||
    p.groups.some((g) => g.people.length) ||
    Boolean(p.photoGroups?.length) ||
    hasGallery ||
    p.videos.length > 0;

  return (
    <div data-testid={`production-page-${p.slug}`}>
      <section className={`${pageTop} pb-16 md:pb-24`}>
        <div className={pageContainer}>
          <div className="mb-5">
            <BackLink />
          </div>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div
              className={
                p.image
                  ? "min-w-0 lg:col-span-7 lg:pt-8"
                  : "min-w-0 lg:col-span-9"
              }
            >
              <PageHeading
                eyebrow="Teatro"
                color={editorialColor}
                titleTestId="production-title"
              >
                {accent ? (
                  <>
                    {p.title.slice(0, -accent.length)}
                    <span
                      className="inline-block max-w-full font-serif font-normal italic"
                      style={{ color: editorialColor }}
                    >
                      {accent}
                    </span>
                  </>
                ) : (
                  p.title
                )}
              </PageHeading>
              <PageReveal delay={0.2}>
                {p.summary && <p className={`mt-8 ${pageLead}`}>{p.summary}</p>}
                {!hasBody && (
                  <p
                    data-testid="production-pending"
                    className={`mt-8 ${pageLead}`}
                  >
                    La sinossi e i materiali dello spettacolo saranno pubblicati
                    qui.
                  </p>
                )}
                {p.link && (
                  <a
                    data-testid="production-external-link"
                    href={p.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group mt-8 inline-flex min-h-11 max-w-full items-center gap-3 rounded-full bg-[#19191B] py-2 pl-6 pr-2 font-bold text-white transition-transform duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 motion-reduce:transition-none ${controlFocus} focus-visible:outline-[#19191B]`}
                  >
                    {p.link.label}
                    <span
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-[#19191B] transition-transform duration-500 motion-safe:group-hover:rotate-45 motion-reduce:transition-none"
                      style={{ background: p.color }}
                    >
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </span>
                  </a>
                )}
                <ContactLinks
                  email={p.email}
                  instagram={p.instagram}
                  hoverColor={p.secondaryColor}
                  testid="production"
                />
              </PageReveal>
            </div>
            {p.image && (
              <PageReveal
                delay={0.15}
                className="min-w-0 pr-3 lg:col-span-5 lg:w-full lg:max-w-[352px] lg:justify-self-center"
              >
                <Zoomable
                  internal
                  testid="production-poster"
                  src={p.image}
                  alt={`Locandina di ${p.title}`}
                  color={p.color}
                  width={p.posterSize?.width}
                  height={p.posterSize?.height}
                />
              </PageReveal>
            )}
          </div>
        </div>
      </section>
      <ProductionDates performances={p.performances} color={p.color} />
      {p.sections.map((s) => (
        <TextSection
          key={s.title}
          eyebrow={s.eyebrow}
          title={s.title}
          paragraphs={s.paragraphs}
          list={s.list}
          stats={s.stats}
          color={editorialColor}
        />
      ))}
      <Videos videos={p.videos} eyebrow={p.videoEyebrow} color={editorialColor} />
      {p.groups.map((g) => (
        <People key={g.title} group={g} />
      ))}
      {p.photoGroups?.length > 0 && (
        <ProductionPhotoCards
          key={p.slug}
          groups={p.photoGroups}
          color={editorialColor}
          secondaryColor={p.secondaryColor}
        />
      )}
      {hasGallery && (
        <MediaGallery
          key={p.slug}
          testid="production-gallery"
          eyebrow={p.galleryEyebrow}
          title={p.galleryTitle ?? "Foto"}
          titleAccent={p.galleryTitleAccent}
          items={p.gallery}
          mosaic={p.galleryMosaic}
          rowBreaks={p.galleryRowBreaks}
          album={p.galleryAlbum}
          fullscreen={p.galleryFullscreen}
          color={p.galleryColor ?? p.color}
        />
      )}
    </div>
  );
}
