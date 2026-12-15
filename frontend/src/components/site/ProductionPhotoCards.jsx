import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { asset } from "@/lib/content";
import {
  controlFocus,
  pageContainer,
  PageReveal,
  sectionTitle,
} from "./InternalPage";
import { ProductionPhotoLightbox } from "./ProductionPhotoLightbox";

const arrowClass = `grid h-11 shrink-0 place-items-center rounded-full text-[#19191B] transition-colors hover:bg-[#F3EFEA] focus-visible:outline-[#19191B] motion-reduce:transition-none ${controlFocus}`;
const mobileScreen = "(width < 640px)";

function subscribeToMobileScreen(callback) {
  const query = window.matchMedia(mobileScreen);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

const isMobileScreen = () => window.matchMedia(mobileScreen).matches;
const isServerMobileScreen = () => false;

function PhotoCard({
  card: {
    title,
    photos,
    shadowColor = "#19191B",
    ratio = "4 / 5",
    width,
    scale = 1,
    zoomOrigin = "center",
  },
  panPanorama,
  order,
  reducedMotion,
}) {
  const [index, setIndex] = useState(0);
  const [lightboxStartIndex, setLightboxStartIndex] = useState(0);
  const headingId = useId();
  const swipeStart = useRef(null);
  const swipeMoved = useRef(false);
  const hasMultiplePhotos = photos.length > 1;
  const canNavigate = panPanorama || hasMultiplePhotos;
  const photo = photos[panPanorama ? 0 : index];
  const [carouselRef, carousel] = useEmblaCarousel({
    active: panPanorama,
    align: "start",
  });
  const spans = {
    full: "col-span-2 lg:col-span-4",
    half: "col-span-2 sm:col-span-1 lg:col-span-2",
    "two-columns": "col-span-2",
  };
  const span = spans[width] ?? "";
  const arrowWidth = span ? "w-11" : "w-6 min-[375px]:w-8 sm:w-11";

  useEffect(() => {
    if (!carousel) return;
    const selectView = () => setIndex(carousel.selectedScrollSnap());
    const snapImmediately = () => {
      if (reducedMotion) carousel.scrollTo(carousel.selectedScrollSnap(), true);
    };
    carousel
      .on("select", selectView)
      .on("reInit", selectView)
      .on("pointerUp", snapImmediately);
    selectView();
    return () => {
      carousel
        .off("select", selectView)
        .off("reInit", selectView)
        .off("pointerUp", snapImmediately);
    };
  }, [carousel, reducedMotion]);

  const move = (offset) => {
    if (panPanorama) {
      if (offset < 0) carousel?.scrollPrev(Boolean(reducedMotion));
      else carousel?.scrollNext(Boolean(reducedMotion));
      return;
    }

    setIndex((current) => (current + offset + photos.length) % photos.length);
  };

  const startSwipe = (event) => {
    swipeMoved.current = false;
    if (event.pointerType !== "touch" || !event.isPrimary) return;
    swipeStart.current = { x: event.clientX, y: event.clientY };
  };

  const endSwipe = (event) => {
    if (event.pointerType !== "touch" || !event.isPrimary) return;
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;

    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    swipeMoved.current = Math.hypot(x, y) >= 10;
    if (Math.abs(x) >= 40 && Math.abs(x) > Math.abs(y) * 1.5) {
      move(x < 0 ? 1 : -1);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  };

  return (
    <motion.li
      className={`min-w-0 focus-within:!transform-none focus-within:!opacity-100 motion-reduce:!transform-none motion-reduce:!opacity-100 ${span}`}
      initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.9,
        delay: (order % 4) * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Dialog onOpenChange={(open) => {
        if (open) setLightboxStartIndex(panPanorama ? 0 : index);
      }}>
        <article
          className="group/cast"
          style={{ "--cast-shadow": shadowColor }}
          aria-labelledby={headingId}
          aria-roledescription={canNavigate ? "carosello" : undefined}
          onKeyDown={canNavigate ? handleKeyDown : undefined}
        >
          <div
            ref={panPanorama ? carouselRef : undefined}
            className={`relative overflow-hidden rounded-2xl bg-[#F3EFEA]
              motion-safe:transition-[transform,box-shadow] motion-safe:duration-200 motion-safe:ease-out
              [@media(hover:hover)]:motion-safe:group-hover/cast:-translate-y-1
              [@media(hover:hover)]:group-hover/cast:shadow-[6px_6px_0_var(--cast-shadow)]
              motion-safe:group-has-[:focus-visible]/cast:-translate-y-1
              group-has-[:focus-visible]/cast:shadow-[6px_6px_0_var(--cast-shadow)]
              ${canNavigate ? "[touch-action:pan-y_pinch-zoom]" : ""} ${panPanorama ? "select-none" : ""}`}
            style={{ aspectRatio: panPanorama ? `calc((${ratio}) / 2)` : ratio }}
            onPointerDown={hasMultiplePhotos ? startSwipe : undefined}
            onPointerUp={hasMultiplePhotos ? endSwipe : undefined}
            onPointerCancel={
              hasMultiplePhotos
                ? () => {
                    swipeStart.current = null;
                  }
                : undefined
            }
          >
            <div className={panPanorama ? "flex h-full" : "absolute inset-0"}>
              {photos.map(({ src, alt, crop }, photoIndex) => (
                <div
                  key={src}
                  aria-hidden={!panPanorama && photoIndex !== index}
                  className={
                    panPanorama
                      ? "relative min-w-0 flex-[0_0_100%]"
                      : `pointer-events-none absolute inset-0 ${photoIndex === index ? "opacity-100" : "opacity-0"} ${hasMultiplePhotos ? "transition-opacity duration-300 ease-in-out motion-reduce:transition-none" : ""}`
                  }
                >
                  <img
                    src={asset(src)}
                    alt={alt}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    className={`pointer-events-none absolute left-0 top-0 h-full object-cover ${panPanorama ? "w-[200%] max-w-none" : "w-full"}`}
                    style={{
                      objectPosition: crop,
                      scale,
                      transformOrigin: zoomOrigin,
                    }}
                  />
                </div>
              ))}
              {panPanorama && (
                <div aria-hidden="true" className="min-w-0 flex-[0_0_100%]" />
              )}
            </div>
            <DialogTrigger asChild>
              <button
                type="button"
                aria-label={`Ingrandisci la foto di ${title}`}
                onClick={(event) => {
                  if (hasMultiplePhotos && event.detail && swipeMoved.current) event.preventDefault();
                }}
                className={`absolute inset-0 cursor-pointer rounded-2xl focus-visible:outline-offset-[-3px] focus-visible:outline-white ${controlFocus}`}
              />
            </DialogTrigger>
          </div>
          <div className="mt-1 flex min-h-11 items-center justify-between gap-1 sm:mt-2 sm:gap-2">
            <h4
              id={headingId}
              className="min-w-0 break-words font-display text-base font-extrabold leading-tight tracking-tight sm:text-lg md:text-xl"
            >
              {title}
            </h4>
            {canNavigate && (
              <div className="flex shrink-0 items-center">
                <button
                  type="button"
                  className={`${arrowClass} ${arrowWidth} aria-disabled:opacity-40`}
                  aria-label={panPanorama ? "Scorri la panoramica a sinistra" : `Foto precedente di ${title}`}
                  aria-disabled={panPanorama && index === 0 ? true : undefined}
                  onClick={() => move(-1)}
                >
                  <ChevronLeft aria-hidden="true" size={18} />
                </button>
                <p
                  role="status"
                  aria-atomic="true"
                  className="whitespace-nowrap font-mono text-[10px] tabular-nums text-[#5A5960] sm:text-xs"
                >
                  <span className="sr-only">{panPanorama ? "Vista " : "Foto "}</span>
                  {index + 1} / {panPanorama ? 2 : photos.length}
                  <span className="sr-only">. {photo.alt}</span>
                </p>
                <button
                  type="button"
                  className={`${arrowClass} ${arrowWidth} aria-disabled:opacity-40`}
                  aria-label={panPanorama ? "Scorri la panoramica a destra" : `Foto successiva di ${title}`}
                  aria-disabled={panPanorama && index === 1 ? true : undefined}
                  onClick={() => move(1)}
                >
                  <ChevronRight aria-hidden="true" size={18} />
                </button>
              </div>
            )}
          </div>
        </article>
        <ProductionPhotoLightbox
          title={title}
          photos={photos}
          index={panPanorama ? 0 : index}
          startIndex={lightboxStartIndex}
          onSelect={setIndex}
          reducedMotion={reducedMotion}
        />
      </Dialog>
    </motion.li>
  );
}

export function ProductionPhotoCards({ groups, color, secondaryColor = color }) {
  const reducedMotion = useReducedMotion();
  const isMobile = useSyncExternalStore(
    subscribeToMobileScreen,
    isMobileScreen,
    isServerMobileScreen,
  );

  return (
    <section
      aria-labelledby="palco-e-quinte"
      className="border-t border-[#E7E2DA] bg-[#FAF8F5] py-16 text-[#19191B] md:py-24"
    >
      <div className={pageContainer}>
        <PageReveal>
          <h2 id="palco-e-quinte" className={sectionTitle}>
            Il Cast
          </h2>
        </PageReveal>
        {groups.map(({ title, cards }, index) => (
          <div
            key={title}
            className={
              index === 0
                ? "mt-12 md:mt-16"
                : "mt-14 border-t border-[#E7E2DA] pt-10 md:mt-20 md:pt-14"
            }
          >
            <PageReveal>
              <h3
                className="font-serif text-2xl font-normal italic md:text-3xl"
                style={{ color: secondaryColor }}
              >
                {title}
              </h3>
            </PageReveal>
            <ul className="mt-6 grid grid-cols-2 items-start gap-x-3 gap-y-4 sm:gap-x-5 sm:gap-y-8 md:mt-8 md:gap-y-10 lg:grid-cols-4 lg:gap-x-7">
              {cards.map((card, order) => (
                <PhotoCard
                  key={
                    card.panOnMobile && isMobile
                      ? `${card.title}-mobile`
                      : card.title
                  }
                  card={card}
                  panPanorama={Boolean(card.panOnMobile && isMobile)}
                  order={order}
                  reducedMotion={reducedMotion}
                />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
