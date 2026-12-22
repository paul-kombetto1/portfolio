"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Play, Plus } from "lucide-react";
import type { CreaCategory, CreaDictionary, CreaLang, CreaOrgId } from "@/lib/creatif-types";
import type { CreaMedia } from "@/content/creatif/media";
import { asset } from "@/lib/asset";
import {
  formatMediaAlt,
  getOrgLabel,
  isCreaCategory,
  isCreaOrgId,
} from "@/lib/creatif-content";

type CreaGalleryProps = {
  lang: CreaLang;
  dict: CreaDictionary;
  media: CreaMedia[];
  onOpenLightbox: (items: CreaMedia[], startIndex: number) => void;
};

const CATEGORY_ORDER: CreaCategory[] = [
  "events",
  "moments",
  "recruitment",
  "brand",
  "identity",
  "carousel",
  "video",
];

const ORG_ORDER: CreaOrgId[] = ["gavel", "touttalent", "liam", "kawa", "autre"];
const PAGE_SIZE = 16;

export function CreaGallery({ lang, dict, media, onOpenLightbox }: CreaGalleryProps) {
  const [selectedCat, setSelectedCat] = useState<"all" | CreaCategory>("all");
  const [selectedOrg, setSelectedOrg] = useState<"all" | CreaOrgId>("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const viewLabel = lang === "fr" ? "Voir" : "View";

  const presentCategories = useMemo(() => {
    const present = new Set<CreaCategory>();
    media.forEach((item) => {
      if (isCreaCategory(item.cat)) present.add(item.cat);
    });
    return CATEGORY_ORDER.filter((cat) => present.has(cat));
  }, [media]);

  const presentOrgs = useMemo(() => {
    const present = new Set<CreaOrgId>();
    media.forEach((item) => {
      if (isCreaOrgId(item.org)) present.add(item.org);
    });
    return ORG_ORDER.filter((org) => present.has(org));
  }, [media]);

  const orgScopedMedia = useMemo(() => {
    if (selectedOrg === "all") return media;
    return media.filter((item) => item.org === selectedOrg);
  }, [media, selectedOrg]);

  const catCounts = useMemo(() => {
    const map: Record<string, number> = { all: orgScopedMedia.length };
    for (const item of orgScopedMedia) {
      map[item.cat] = (map[item.cat] ?? 0) + 1;
    }
    return map;
  }, [orgScopedMedia]);

  const filteredMedia = useMemo(() => {
    if (selectedCat === "all") return orgScopedMedia;
    return orgScopedMedia.filter((item) => item.cat === selectedCat);
  }, [orgScopedMedia, selectedCat]);

  const visibleMedia = useMemo(
    () => filteredMedia.slice(0, visibleCount),
    [filteredMedia, visibleCount],
  );

  const remaining = Math.max(0, filteredMedia.length - visibleMedia.length);

  const handleSelectCat = (cat: "all" | CreaCategory) => {
    setSelectedCat(cat);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSelectOrg = (org: "all" | CreaOrgId) => {
    setSelectedOrg(org);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section
      id="gallery"
      className="crea-grid-bg relative border-t border-[#E2E8F0] bg-[#F8FAFC]/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-5 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="crea-mono mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              {dict.gallery.eyebrow}
            </span>
            <h2
              className="crea-display font-extrabold leading-[1.04] text-[#0F172A]"
              style={{ fontSize: "clamp(2.1rem, 4.5vw, 3.8rem)" }}
            >
              {dict.gallery.title}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#475569] sm:text-base">
            {dict.gallery.intro}
          </p>
        </div>

        {/* Primary category filter pills */}
        <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label={dict.gallery.eyebrow}>
          <button
            type="button"
            onClick={() => handleSelectCat("all")}
            aria-pressed={selectedCat === "all"}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
              selectedCat === "all"
                ? "bg-[#2563EB] text-white shadow-sm shadow-[#2563EB]/25"
                : "border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#2563EB] hover:text-[#2563EB]"
            }`}
          >
            {dict.gallery.all}{" "}
            <span className="crea-mono opacity-80">({catCounts.all ?? 0})</span>
          </button>

          {presentCategories.map((cat) => {
            const count = catCounts[cat] ?? 0;
            const active = selectedCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleSelectCat(cat)}
                aria-pressed={active}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? "bg-[#2563EB] text-white shadow-sm shadow-[#2563EB]/25"
                    : "border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#2563EB] hover:text-[#2563EB]"
                }`}
              >
                {dict.gallery.categories[cat]}{" "}
                <span className="crea-mono opacity-80">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Discreet secondary organization filter */}
        <div className="mb-10 flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-6">
          <button
            type="button"
            onClick={() => handleSelectOrg("all")}
            aria-pressed={selectedOrg === "all"}
            className={`crea-mono rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
              selectedOrg === "all"
                ? "bg-[#DBEAFE] text-[#1D4ED8]"
                : "text-[#64748B] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
            }`}
          >
            {dict.gallery.all}
          </button>

          {presentOrgs.map((org) => {
            const active = selectedOrg === org;
            return (
              <button
                key={org}
                type="button"
                onClick={() => handleSelectOrg(org)}
                aria-pressed={active}
                className={`crea-mono rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                  active
                    ? "bg-[#DBEAFE] text-[#1D4ED8]"
                    : "text-[#64748B] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                }`}
              >
                {dict.gallery.orgs[org]}
              </button>
            );
          })}
        </div>

        {/* Responsive square grid (2 cols mobile, 4 cols desktop) with framer-motion layout */}
        <motion.div
          layout
          className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4"
        >
          {visibleMedia.map((item, idx) => {
            const isVideo = item.kind === "video";
            const thumbSrc = asset(isVideo ? (item.poster ?? item.thumb) : item.thumb);
            const orgName = getOrgLabel(item, dict);

            return (
              <motion.button
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                type="button"
                onClick={() => onOpenLightbox(filteredMedia, idx)}
                data-cursor-label={viewLabel}
                className="group relative aspect-square w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white text-left shadow-sm transition-colors hover:border-[#93C5FD] sm:rounded-3xl"
              >
                <img
                  src={thumbSrc}
                  alt={formatMediaAlt(item, dict, lang)}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.04]"
                />

                {/* Video play pill */}
                {isVideo && (
                  <span className="crea-mono absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-md">
                    <Play className="h-3 w-3 fill-current" />
                    {dict.gallery.videoLabel}
                  </span>
                )}

                {/* Hover mono label org · year */}
                <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 translate-y-3 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="crea-mono flex items-center justify-between gap-2 rounded-xl border border-[#DBEAFE] bg-white/95 px-3 py-2 text-[11px] font-medium text-[#0F172A] shadow-md backdrop-blur-sm">
                    <span className="truncate">{orgName}</span>
                    <span className="shrink-0 text-[#2563EB]">{item.year}</span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Load more button (+16) */}
        {remaining > 0 && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#2563EB] bg-white px-7 py-3.5 text-sm font-semibold text-[#2563EB] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#2563EB] hover:text-white"
            >
              <Plus className="h-4 w-4" />
              <span>{dict.gallery.more}</span>
              <span className="crea-mono text-xs opacity-75">
                (+{Math.min(PAGE_SIZE, remaining)})
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
