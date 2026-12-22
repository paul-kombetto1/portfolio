"use client";

import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { CreaDictionary, CreaLang } from "@/lib/creatif-types";
import type { CreaMedia } from "@/content/creatif/media";
import { asset } from "@/lib/asset";
import { formatMediaAlt, getOrgLabel } from "@/lib/creatif-content";
import { pauseCreaScroll } from "./crea-scroll-store";

type CreaLightboxProps = {
  lang: CreaLang;
  dict: CreaDictionary;
  items: CreaMedia[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
};

export function CreaLightbox({
  lang,
  dict,
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: CreaLightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const isOpen = activeIndex !== null && items.length > 0;
  const currentIndex = activeIndex ?? 0;
  const currentItem = isOpen ? items[currentIndex] : null;

  const goPrev = useCallback(() => {
    if (items.length <= 1) return;
    onChangeIndex((currentIndex - 1 + items.length) % items.length);
  }, [currentIndex, items.length, onChangeIndex]);

  const goNext = useCallback(() => {
    if (items.length <= 1) return;
    onChangeIndex((currentIndex + 1) % items.length);
  }, [currentIndex, items.length, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    pauseCreaScroll(true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      pauseCreaScroll(false);
    };
  }, [isOpen, goPrev, goNext, onClose]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (delta < -48) {
      goNext();
    } else if (delta > 48) {
      goPrev();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && currentItem && (
        <motion.div
          key="crea-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={formatMediaAlt(currentItem, dict, lang)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-white/[0.97] p-4 backdrop-blur-md sm:p-6 lg:p-8"
        >
          {/* Top bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4"
          >
            <div className="crea-mono flex flex-wrap items-center gap-2 text-xs text-[#475569]">
              <span className="font-semibold text-[#0F172A]">
                {getOrgLabel(currentItem, dict)}
              </span>
              <span className="text-[#CBD5E1]">·</span>
              <span className="text-[#2563EB]">{currentItem.year}</span>
              {currentItem.kind === "video" && (
                <>
                  <span className="text-[#CBD5E1]">·</span>
                  <span>{dict.creation.videoLabel}</span>
                </>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="crea-mono hidden text-xs font-medium text-[#64748B] sm:inline">
                {String(currentIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label={dict.creation.close}
                className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
              >
                <span>{dict.creation.close}</span>
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Center media stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative mx-auto my-4 flex w-full max-w-6xl flex-1 items-center justify-center overflow-hidden"
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label={dict.creation.prev}
                className="absolute left-0 z-10 hidden h-12 w-12 items-center justify-center rounded-full border border-[#DBEAFE] bg-white/95 text-[#0F172A] shadow-sm transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white md:inline-flex"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="flex max-h-[76vh] max-w-full items-center justify-center px-0 md:px-16"
              >
                {currentItem.kind === "video" && currentItem.video ? (
                  <video
                    key={currentItem.id}
                    controls
                    playsInline
                    preload="none"
                    poster={asset(currentItem.poster ?? currentItem.thumb)}
                    className="max-h-[74vh] max-w-full rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF] shadow-xl"
                  >
                    <source src={asset(currentItem.video)} type="video/mp4" />
                  </video>
                ) : (
                  <img
                    src={asset(currentItem.full)}
                    alt={formatMediaAlt(currentItem, dict, lang)}
                    width={currentItem.width}
                    height={currentItem.height}
                    className="max-h-[74vh] max-w-full rounded-2xl border border-[#E2E8F0] bg-white object-contain shadow-[0_24px_64px_-28px_rgba(15,23,42,0.28)]"
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {items.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label={dict.creation.next}
                className="absolute right-0 z-10 hidden h-12 w-12 items-center justify-center rounded-full border border-[#DBEAFE] bg-white/95 text-[#0F172A] shadow-sm transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white md:inline-flex"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Bottom mobile controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-[#E2E8F0] pt-4 md:justify-center"
          >
            {items.length > 1 ? (
              <div className="flex w-full items-center justify-between md:w-auto md:gap-4">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>{dict.creation.prev}</span>
                </button>
                <span className="crea-mono text-xs font-semibold text-[#2563EB]">
                  {String(currentIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  <span>{dict.creation.next}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <span className="crea-mono text-xs text-[#64748B]">01 / 01</span>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
