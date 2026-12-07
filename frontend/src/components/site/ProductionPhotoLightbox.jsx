import { useEffect, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DialogClose, DialogTitle } from "@/components/ui/dialog";
import { asset } from "@/lib/content";
import { controlFocus, PageDialogContent } from "./InternalPage";
import "./production-photo-lightbox.css";

const arrowClass = `pointer-events-auto grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20 ${controlFocus}`;

export function ProductionPhotoLightbox({
  title,
  photos,
  index,
  startIndex,
  onSelect,
  reducedMotion,
  onCloseAutoFocus,
  testid,
}) {
  const heading = useRef(null);
  const dragStart = useRef(0);
  const canNavigate = photos.length > 1;
  const [viewportRef, carousel] = useEmblaCarousel({
    active: canNavigate,
    loop: true,
    slidesToScroll: 1,
    skipSnaps: false,
    startIndex,
  });

  useEffect(() => {
    if (!carousel) return;

    const selectPhoto = () => onSelect(carousel.selectedScrollSnap());
    const startDrag = () => {
      dragStart.current = carousel.selectedScrollSnap();
    };
    const finishDrag = () => {
      const start = dragStart.current;
      const next = carousel.selectedScrollSnap();
      const count = photos.length;
      const advance = (next - start + count) % count;

      // Even if a long drag overshoots, settle on an adjacent photo.
      if (advance > 1 && advance < count - 1) {
        const step = advance <= count / 2 ? 1 : -1;
        carousel.scrollTo((start + step + count) % count, true);
      } else if (reducedMotion) {
        carousel.scrollTo(next, true);
      }
    };

    carousel
      .on("select", selectPhoto)
      .on("reInit", selectPhoto)
      .on("pointerDown", startDrag)
      .on("pointerUp", finishDrag);
    selectPhoto();

    return () => {
      carousel
        .off("select", selectPhoto)
        .off("reInit", selectPhoto)
        .off("pointerDown", startDrag)
        .off("pointerUp", finishDrag);
    };
  }, [carousel, onSelect, photos.length, reducedMotion]);

  const previous = () => carousel?.scrollPrev(Boolean(reducedMotion));
  const next = () => carousel?.scrollNext(Boolean(reducedMotion));

  return (
    <PageDialogContent
      data-testid={testid}
      aria-describedby={undefined}
      closeLabel="Chiudi visualizzatore"
      overlayClassName="bg-transparent data-[state=open]:animate-none data-[state=closed]:animate-none"
      closeClassName="pointer-events-auto right-[var(--photo-viewer-right)] top-[var(--photo-viewer-top)] text-white opacity-100 focus:ring-white focus:ring-offset-[#19191B] data-[state=open]:bg-white/10 data-[state=open]:text-white"
      className="production-photo-lightbox !pointer-events-none inset-0 h-dvh w-full max-w-none translate-x-0 translate-y-0 grid-rows-[auto_minmax(0,1fr)_auto] gap-0 overflow-hidden rounded-none border-0 bg-[#19191B]/[98%] px-0 pb-[var(--photo-viewer-bottom)] pt-[var(--photo-viewer-top)] text-white shadow-none sm:rounded-none"
      onOpenAutoFocus={(event) => {
        event.preventDefault();
        heading.current?.focus();
      }}
      onCloseAutoFocus={onCloseAutoFocus}
      onKeyDown={(event) => {
        if (!canNavigate) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          if (event.key === "ArrowLeft") previous();
          else next();
        }
      }}
    >
      <DialogClose
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onMouseDown={(event) => event.preventDefault()}
        className="pointer-events-auto absolute inset-0 -z-10"
      />
      <header className="flex min-h-11 items-center pl-[var(--photo-viewer-left)] pr-[calc(var(--photo-viewer-right)+3.5rem)]">
        <DialogTitle
          ref={heading}
          tabIndex={-1}
          className="pointer-events-auto break-words font-display text-lg font-bold focus:outline-none sm:text-2xl"
        >
          {title}
        </DialogTitle>
      </header>
      <div
        ref={canNavigate ? viewportRef : undefined}
        className="min-h-0 min-w-0 overflow-hidden select-none [touch-action:pan-y_pinch-zoom]"
      >
        <div className="flex h-full">
          {photos.map(({ src, alt }, photoIndex) => (
            <div
              key={src}
              aria-hidden={photoIndex !== index}
              className="grid min-w-0 flex-[0_0_100%] grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] place-items-center py-[var(--photo-viewer-image-gap)] pl-[calc(var(--photo-viewer-left)+var(--photo-viewer-image-gap))] pr-[calc(var(--photo-viewer-right)+var(--photo-viewer-image-gap))]"
            >
              <img
                src={asset(src)}
                alt={alt}
                draggable={false}
                loading={photoIndex === index ? "eager" : "lazy"}
                onLoad={({ currentTarget: image }) => {
                  image.toggleAttribute("data-portrait", image.naturalHeight > image.naturalWidth);
                }}
                className="pointer-events-auto block max-h-full max-w-full rounded-xl object-contain sm:rounded-2xl"
              />
            </div>
          ))}
        </div>
      </div>
      {canNavigate && (
        <div className="flex min-h-11 items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Foto precedente"
            onClick={previous}
            className={arrowClass}
          >
            <ChevronLeft aria-hidden="true" size={20} />
          </button>
          <p
            role="status"
            aria-atomic="true"
            className="pointer-events-auto min-w-[7ch] text-center font-mono text-sm tabular-nums"
          >
            {index + 1} / {photos.length}
            <span className="sr-only">. {photos[index].alt}</span>
          </p>
          <button
            type="button"
            aria-label="Foto successiva"
            onClick={next}
            className={arrowClass}
          >
            <ChevronRight aria-hidden="true" size={20} />
          </button>
        </div>
      )}
    </PageDialogContent>
  );
}
