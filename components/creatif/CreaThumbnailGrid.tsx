"use client";

import type { CreaDictionary, CreaLang } from "@/lib/creatif-types";
import type { CreaMedia } from "@/content/creatif/media";
import { asset } from "@/lib/asset";
import { formatMediaAlt } from "@/lib/creatif-content";

type CreaThumbnailGridProps = {
  items: CreaMedia[];
  /** Full list passed to the lightbox for prev/next navigation (defaults to items). */
  lightboxItems?: CreaMedia[];
  lang: CreaLang;
  dict: CreaDictionary;
  onOpenLightbox: (items: CreaMedia[], startIndex: number) => void;
};

export function CreaThumbnailGrid({
  items,
  lightboxItems,
  lang,
  dict,
  onOpenLightbox,
}: CreaThumbnailGridProps) {
  const navList = lightboxItems ?? items;

  return (
    <div className="crea-thumb-grid">
      {items.map((item, idx) => {
        const alt = formatMediaAlt(item, dict, lang);
        const targetIndex = lightboxItems
          ? Math.max(0, navList.findIndex((m) => m.id === item.id))
          : idx;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpenLightbox(navList, targetIndex)}
            aria-label={alt}
            className="group relative aspect-square w-full overflow-hidden rounded-[9px] border border-[#E2E8F0] bg-[#EFF6FF] transition-all duration-200 hover:border-[#2563EB] hover:shadow-[0_8px_20px_-10px_rgba(37,99,235,0.45)]"
          >
            <img
              src={asset(item.thumb)}
              alt={alt}
              width={item.width}
              height={item.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.06]"
            />
          </button>
        );
      })}
    </div>
  );
}
