"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import type { CaseLabels, CreaCarousel, CreaDictionary, CreaLang } from "@/lib/creatif-types";
import type { CreaMedia } from "@/content/creatif/media";
import { asset } from "@/lib/asset";
import { formatMediaAlt } from "@/lib/creatif-content";

type CreaCarouselDeckProps = {
  lang: CreaLang;
  dict: CreaDictionary;
  labels: CaseLabels;
  carousel: CreaCarousel;
  slides: CreaMedia[];
  onOpenLightbox: (items: CreaMedia[], startIndex: number) => void;
};

export function CreaCarouselDeck({
  lang,
  dict,
  labels,
  carousel,
  slides,
  onOpenLightbox,
}: CreaCarouselDeckProps) {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  const count = slides.length;
  const dragLabel = lang === "fr" ? "Glisser" : "Drag";
  const zoomLabel = lang === "fr" ? "Agrandir la slide" : "Zoom slide";

  const goTo = useCallback(
    (nextIndex: number) => {
      if (count === 0) return;
      const wrapped = ((nextIndex % count) + count) % count;
      setDirection(nextIndex >= active ? 1 : -1);
      setActive(wrapped);
    },
    [active, count],
  );

  const goPrev = useCallback(() => goTo(active - 1), [active, goTo]);
  const goNext = useCallback(() => goTo(active + 1), [active, goTo]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -55 || info.velocity.x < -380) {
      goNext();
    } else if (info.offset.x > 55 || info.velocity.x > 380) {
      goPrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  if (count === 0) return null;

  const activeSlide = slides[active];
  const activeNote = carousel.notes[active] ?? carousel.notes[0];
  const nextSlide = slides[(active + 1) % count];
  const thirdSlide = slides[(active + 2) % count];

  return (
    <div className="mt-14 rounded-[2rem] border border-[#DBEAFE] bg-[#EFF6FF]/65 p-6 sm:p-9 lg:mt-20 lg:p-12">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-3 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="crea-mono mb-2 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            {labels.carousel}
          </span>
          <h4 className="crea-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            {carousel.title}
          </h4>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#475569]">{carousel.intro}</p>
      </div>

      {/* Two columns: draggable deck on left, synchronized annotation on right */}
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Draggable deck */}
        <div
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={carousel.title}
          onKeyDown={handleKeyDown}
          className="lg:col-span-6"
        >
          <div
            data-cursor-label={dragLabel}
            className="relative mx-auto aspect-square w-full max-w-[440px] select-none"
          >
            {/* Background stacked preview cards */}
            {count > 2 && thirdSlide && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl border border-[#DBEAFE] bg-white opacity-55 shadow-sm"
                style={{ transform: "translate(16px, 12px) scale(0.92) rotate(3deg)" }}
              >
                <img
                  src={asset(thirdSlide.thumb)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            {count > 1 && nextSlide && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl border border-[#DBEAFE] bg-white opacity-80 shadow-md"
                style={{ transform: "translate(8px, 6px) scale(0.96) rotate(1.5deg)" }}
              >
                <img
                  src={asset(nextSlide.thumb)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            {/* Active draggable slide */}
            <AnimatePresence initial={false} mode="popLayout" custom={direction}>
              <motion.div
                key={activeSlide.id}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 70 : -70, scale: 0.96, rotate: direction > 0 ? 3 : -3 }}
                animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -90 : 90, scale: 0.94, rotate: direction > 0 ? -4 : 4 }}
                transition={{ type: "spring", stiffness: 310, damping: 28 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.45}
                onDragEnd={handleDragEnd}
                whileDrag={{ scale: 0.985, cursor: "grabbing" }}
                className="relative z-10 h-full w-full cursor-grab overflow-hidden rounded-3xl border border-[#DBEAFE] bg-white shadow-[0_24px_50px_-24px_rgba(37,99,235,0.34)]"
              >
                <img
                  src={asset(activeSlide.thumb)}
                  alt={formatMediaAlt(activeSlide, dict, lang)}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />

                <button
                  type="button"
                  onClick={() => onOpenLightbox(slides, active)}
                  aria-label={zoomLabel}
                  className="absolute right-3.5 top-3.5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DBEAFE] bg-white/95 text-[#0F172A] shadow-sm backdrop-blur-sm transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls + pagination + mono counter */}
          <div className="mx-auto mt-6 flex max-w-[440px] items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label={dict.gallery.prev}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#0F172A] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={dict.gallery.next}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#0F172A] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-1.5" role="tablist" aria-label={labels.slide}>
              {slides.map((slide, idx) => {
                const isCurrent = idx === active;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`${labels.slide} ${idx + 1}`}
                    onClick={() => goTo(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isCurrent ? "w-7 bg-[#2563EB]" : "w-2 bg-[#BFDBFE] hover:bg-[#60A5FA]"
                    }`}
                  />
                );
              })}
            </div>

            <span className="crea-mono text-xs font-semibold text-[#2563EB]">
              {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Synchronized slide annotation */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl border border-[#DBEAFE] bg-white p-7 shadow-sm sm:p-9">
            <div className="mb-4 flex items-center justify-between">
              <span className="crea-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
                {labels.slide} {String(active + 1).padStart(2, "0")}
              </span>
              <span className="crea-mono text-[11px] text-[#94A3B8]">← / →</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`note-${active}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="min-h-[120px]"
              >
                <h5 className="crea-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                  {activeNote?.title}
                </h5>
                <p className="mt-3 text-base leading-relaxed text-[#475569]">{activeNote?.text}</p>
              </motion.div>
            </AnimatePresence>

            {/* Quick step switcher */}
            <div className="mt-7 flex flex-wrap gap-2 border-t border-[#E2E8F0] pt-5">
              {carousel.notes.map((note, idx) => {
                const isCurrent = idx === active;
                return (
                  <button
                    key={`${note.title}-${idx}`}
                    type="button"
                    onClick={() => goTo(idx)}
                    className={`crea-mono rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors ${
                      isCurrent
                        ? "bg-[#2563EB] text-white"
                        : "bg-[#EFF6FF] text-[#475569] hover:bg-[#DBEAFE] hover:text-[#1D4ED8]"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")} · {note.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
