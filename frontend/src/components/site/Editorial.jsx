import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Mail,
  ZoomIn,
} from "lucide-react";
import {
  Dialog,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Eyebrow } from "./Reveal";
import { ProductionPhotoLightbox } from "./ProductionPhotoLightbox";
import { SocialIconLink } from "./SocialLinks";
import {
  ImageDialogContent,
  PageDialogContent,
  PageReveal,
  controlFocus,
  outlineAction,
  pageContainer,
  sectionTitle,
} from "./InternalPage";
import { asset } from "@/lib/content";
import { thumbImage } from "@/lib/thumbs.mjs";
import { cn } from "@/lib/utils";

// Immagine mostrata intera e ingrandibile con un tocco (copertina, locandine).
// Con `thumb` (es. "poster") in pagina va la versione ridotta; ingrandita resta l'originale.
export const Zoomable = ({
  src,
  thumb,
  sizes,
  alt,
  color,
  testid,
  width,
  height,
  loading,
  shadowOffset = 12,
  internal = false,
}) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          data-testid={testid}
          aria-label={`Ingrandisci: ${alt}`}
          className={`group relative block w-full max-w-[380px] mx-auto cursor-pointer${internal ? ` rounded-md ${controlFocus}` : ""}`}
        >
          <img
            {...(thumb ? thumbImage(src, thumb, asset) : { src: asset(src) })}
            sizes={thumb ? sizes : undefined}
            alt={alt}
            width={width}
            height={height}
            loading={loading}
            className={`h-auto w-full rounded-md border-2 border-[#19191B] transition-transform duration-300 ${
              internal
                ? "motion-safe:group-hover:-translate-y-1 motion-reduce:transition-none"
                : "group-hover:-translate-y-1"
            }`}
            style={{
              boxShadow: `${shadowOffset}px ${shadowOffset}px 0 ${color}`,
            }}
          />
          <span className="absolute bottom-3 right-3 h-10 w-10 rounded-full bg-[#19191B] text-white grid place-items-center">
            <ZoomIn className="h-4 w-4" />
          </span>
        </button>
      </DialogTrigger>
      <ImageDialogContent
        data-testid={`${testid}-lightbox`}
        className="w-auto max-w-[94vw] focus:outline-none"
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          event.currentTarget.focus({ preventScroll: true });
        }}
      >
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <img
          src={asset(src)}
          alt={alt}
          className="block h-auto w-auto max-h-[85dvh] max-w-[94vw] object-contain"
        />
      </ImageDialogContent>
    </Dialog>
  );
};

// Recapiti dedicati (email e Instagram): compaiono solo se compilati.
export const ContactLinks = ({ email, instagram, testid, hoverColor, hoverTextColor }) =>
  (email || instagram) && (
    <div
      className="mt-5 flex gap-3"
      style={{ "--site-social-hover": hoverColor, "--site-social-hover-text": hoverTextColor }}
    >
      {email && (
        <SocialIconLink
          icon={Mail}
          testid={`${testid}-email-link`}
          href={`mailto:${email}`}
          label={`Scrivi a ${email}`}
        />
      )}
      {instagram && (
        <SocialIconLink
          icon={Instagram}
          testid={`${testid}-instagram-link`}
          href={instagram}
          label="Apri il profilo Instagram"
          external
        />
      )}
    </div>
  );

function StatValue({ value }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, amount: 0.6 });
  const reducedMotion = useReducedMotion();
  const count = useMotionValue(0);
  const digits = useTransform(count, Math.round);
  const target = /^\d+\+?$/.test(value) ? parseInt(value, 10) : null;

  useEffect(() => {
    if (!visible || reducedMotion || target === null) return;
    const controls = animate(count, target, {
      duration: target < 10 ? 0.7 : 1.1,
      ease: [0.22, 0.65, 0.35, 1],
    });
    return () => controls.stop();
  }, [count, reducedMotion, target, visible]);

  if (reducedMotion || target === null) return value;
  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true" className="inline-block tabular-nums">
        <motion.span>{digits}</motion.span>
        {String(value).endsWith("+") && "+"}
      </span>
    </>
  );
}

// Capitolo di testo: non compare finché non ha paragrafi. Può avere un elenco e dei numeri.
export const TextSection = ({
  eyebrow,
  title,
  paragraphs,
  list = [],
  stats = [],
  color = "#D60B52",
  textColor,
  testid,
}) =>
  paragraphs.length > 0 && (
    <section
      data-testid={testid}
      className="py-14 md:py-20 border-t border-[#E7E2DA]"
    >
      <div className={`${pageContainer} grid gap-8 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          {eyebrow && (
            <PageReveal>
              <Eyebrow color={color} textColor={textColor}>{eyebrow}</Eyebrow>
            </PageReveal>
          )}
          <PageReveal delay={0.1}>
            <h2 className={eyebrow ? `mt-5 ${sectionTitle}` : sectionTitle}>
              {title}
            </h2>
          </PageReveal>
        </div>
        <PageReveal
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
                <div key={st.label} className="bg-[#FAF8F5] p-5">
                  <dd className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-[#19191B]">
                    <StatValue value={st.value} />
                  </dd>
                  <dt className="mt-1 text-sm text-[#5A5960] leading-snug">
                    {st.label}
                  </dt>
                </div>
              ))}
            </dl>
          )}
        </PageReveal>
      </div>
    </section>
  );

// Galleria con ingrandimento: non compare finché non ha immagini.
export const MediaGallery = ({
  eyebrow,
  title,
  titleAccent,
  color = "#D60B52",
  items,
  testid,
  mosaic = false,
  rowBreaks,
  album,
  fullscreen = false,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [startIndex, setStartIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const opener = useRef(null);
  const active = items[activeIndex];
  const canNavigate = items.length > 1;
  const accent = titleAccent && typeof title === "string" && title.endsWith(titleAccent)
    ? titleAccent
    : null;
  const move = (offset) => {
    setActiveIndex((index) => (index + offset + items.length) % items.length);
  };
  const restoreFocus = (event) => {
    event.preventDefault();
    opener.current?.focus({ preventScroll: true });
  };

  if (items.length === 0) return null;
  const rowStarts = rowBreaks && [0, ...rowBreaks];
  const tiles = items.map((g, i) => (
    <motion.button
      key={g.src}
      type="button"
      data-testid={`${testid}-item-${i}`}
      initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
      whileFocus={
        reducedMotion
          ? undefined
          : { opacity: 1, scale: 1, transition: { duration: 0 } }
      }
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.9,
        delay: (i % 4) * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      onClick={(event) => {
        opener.current = event.currentTarget;
        setStartIndex(i);
        setActiveIndex(i);
        setOpen(true);
      }}
      className={cn(
        "group relative overflow-hidden rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:!transform-none motion-reduce:!opacity-100",
        rowBreaks
          ? "w-full min-w-0 cursor-pointer focus-visible:outline-[#FAF8F5] sm:flex-[var(--photo-scale)_1_0%]"
          : mosaic
            ? "aspect-[var(--photo-ratio)] cursor-pointer bg-[#2a2a2e] focus-visible:outline-[#FAF8F5] sm:aspect-auto"
            : "aspect-[4/3] cursor-pointer bg-[#19191B] focus-visible:outline-[#19191B]",
        mosaic && "motion-safe:transition-[translate] motion-safe:duration-200 motion-safe:[@media(hover:hover)]:hover:[translate:0_-4px]",
        mosaic && g.layout,
      )}
      style={{
        "--photo-ratio": `${g.width} / ${g.height}`,
        "--photo-scale": g.width / g.height,
      }}
      aria-label={`Ingrandisci: ${g.alt}`}
      aria-haspopup="dialog"
    >
      <img
        src={asset(g.thumbnail ?? g.src)}
        alt={g.alt}
        width={g.width}
        height={g.height}
        loading="lazy"
        decoding="async"
        className={cn(
          rowBreaks ? "block h-auto w-full" : "absolute inset-0 h-full w-full",
          mosaic
            ? "object-cover transition-transform [transition-duration:1.1s] motion-safe:group-focus-visible:scale-105 motion-reduce:transition-none"
            : "object-contain",
        )}
      />
    </motion.button>
  ));

  return (
    <section
      data-testid={testid}
      className={
        mosaic
          ? "bg-[#19191B] py-24 text-[#FAF8F5] md:py-36"
          : "border-t border-[#E7E2DA] py-14 md:py-20"
      }
    >
      <div className={pageContainer}>
        <PageReveal>
          {eyebrow && <Eyebrow color={color}>{eyebrow}</Eyebrow>}
          <h2 className={cn(sectionTitle, eyebrow && "mt-6")}>
            {accent ? (
              <>
                {title.slice(0, -accent.length)}
                <span className="font-serif italic font-normal" style={{ color }}>
                  {accent}
                </span>
              </>
            ) : title}
          </h2>
        </PageReveal>
        <div
          className={
            rowStarts
              ? "mt-14 space-y-4"
              : mosaic
                ? "mt-14 grid grid-cols-1 gap-4 sm:auto-rows-[260px] sm:grid-cols-2 md:grid-cols-4"
                : "mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4"
          }
        >
          {rowStarts
            ? rowStarts.map((start, index) => (
                <div key={items[start].src} className="grid gap-4 sm:flex sm:items-start">
                  {tiles.slice(start, rowStarts[index + 1])}
                </div>
              ))
            : tiles}
        </div>
        {album && (
          <a
            href={album.url}
            className={cn(
              outlineAction,
              controlFocus,
              "mt-8 border-current hover:text-[#19191B]",
            )}
          >
            {album.label}
            <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
          </a>
        )}
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        {fullscreen ? (
          <ProductionPhotoLightbox
            testid={`${testid}-lightbox`}
            title={title}
            photos={items}
            index={activeIndex}
            startIndex={startIndex}
            onSelect={setActiveIndex}
            reducedMotion={reducedMotion}
            onCloseAutoFocus={restoreFocus}
          />
        ) : (
          <PageDialogContent
            data-testid={`${testid}-lightbox`}
            aria-describedby={undefined}
            closeLabel="Chiudi visualizzatore"
            closeClassName="top-2 right-2 grid h-11 w-11 place-items-center rounded-full opacity-100 focus:ring-white focus:ring-offset-[#19191B] data-[state=open]:bg-white/10 data-[state=open]:text-white"
            className="max-w-5xl gap-0 overflow-hidden rounded-2xl border-0 bg-[#19191B] p-0 pt-14 text-white"
            onCloseAutoFocus={restoreFocus}
            onKeyDown={(event) => {
              if (!canNavigate) return;
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                move(event.key === "ArrowLeft" ? -1 : 1);
              }
            }}
          >
            <DialogTitle className="sr-only">{title}</DialogTitle>
            {active && (
              <img
                src={asset(active.src)}
                alt={active.alt}
                className="block h-[min(68dvh,calc(100dvh-8rem))] w-full object-contain"
              />
            )}
            {canNavigate && (
              <div className="flex items-center justify-center gap-5 p-2">
                <button
                  type="button"
                  aria-label="Foto precedente"
                  onClick={() => move(-1)}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <ChevronLeft aria-hidden="true" className="h-5 w-5" />
                </button>
                <p
                  role="status"
                  className="min-w-[7ch] text-center font-mono text-sm"
                >
                  {activeIndex + 1} / {items.length}
                  <span className="sr-only">. {active?.alt}</span>
                </p>
                <button
                  type="button"
                  aria-label="Foto successiva"
                  onClick={() => move(1)}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <ChevronRight aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>
            )}
          </PageDialogContent>
        )}
      </Dialog>
    </section>
  );
};
