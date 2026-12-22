"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronUp, FileText, Play, User } from "lucide-react";
import type { CreaDictionary, CreaLang, CreaOrgId } from "@/lib/creatif-types";
import type { CreaMedia } from "@/content/creatif/media";
import { asset } from "@/lib/asset";
import { formatMediaAlt, getOrgLabel, isCreaOrgId } from "@/lib/creatif-content";
import { CreaThumbnailGrid } from "./CreaThumbnailGrid";

type CreaCreationProps = {
  lang: CreaLang;
  dict: CreaDictionary;
  media: CreaMedia[];
  onOpenLightbox: (items: CreaMedia[], startIndex: number) => void;
};

const BRAND_ORDER: CreaOrgId[] = ["gavel", "touttalent", "liam", "kawa"];

const GOAL_PILL_STYLES = [
  "bg-[#DBEAFE] text-[#1D4ED8]",
  "bg-emerald-50 text-emerald-700 border border-emerald-200/80",
  "bg-violet-50 text-violet-700 border border-violet-200/80",
  "bg-sky-50 text-sky-700 border border-sky-200/80",
  "bg-amber-50 text-amber-800 border border-amber-200/80",
  "bg-teal-50 text-teal-700 border border-teal-200/80",
];

function getChannelPillClass(channel: string): string {
  const lower = channel.toLowerCase();
  if (lower.includes("linkedin")) {
    return "bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]";
  }
  return "bg-indigo-50 text-indigo-700 border border-indigo-200/80";
}

function getThreeRowCount(): number {
  if (typeof window === "undefined") return 24;
  if (window.matchMedia("(min-width: 1440px)").matches) return 30;
  if (window.matchMedia("(min-width: 1024px)").matches) return 24;
  if (window.matchMedia("(min-width: 640px)").matches) return 18;
  return 12;
}

export function CreaCreation({ lang, dict, media, onOpenLightbox }: CreaCreationProps) {
  const { creation } = dict;
  const [selectedOrg, setSelectedOrg] = useState<"all" | CreaOrgId>("all");
  const [expanded, setExpanded] = useState(false);
  const [initialCount, setInitialCount] = useState(24);

  useEffect(() => {
    const sync = () => setInitialCount(getThreeRowCount());
    sync();
    window.addEventListener("resize", sync, { passive: true });
    return () => window.removeEventListener("resize", sync);
  }, []);

  const allVisuals = useMemo(
    () =>
      media.filter(
        (item) => item.kind === "image" && item.id !== "portrait" && item.cat !== "portrait",
      ),
    [media],
  );

  const allVideos = useMemo(
    () => media.filter((item) => item.kind === "video"),
    [media],
  );

  const brandCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allVisuals.length };
    for (const item of allVisuals) {
      counts[item.org] = (counts[item.org] ?? 0) + 1;
    }
    return counts;
  }, [allVisuals]);

  const presentBrands = useMemo(() => {
    const set = new Set<CreaOrgId>();
    for (const item of allVisuals) {
      if (isCreaOrgId(item.org)) set.add(item.org);
    }
    return BRAND_ORDER.filter((b) => set.has(b));
  }, [allVisuals]);

  const filteredVisuals = useMemo(() => {
    if (selectedOrg === "all") return allVisuals;
    return allVisuals.filter((item) => item.org === selectedOrg);
  }, [allVisuals, selectedOrg]);

  const visibleVisuals = useMemo(
    () => (expanded ? filteredVisuals : filteredVisuals.slice(0, initialCount)),
    [expanded, filteredVisuals, initialCount],
  );

  const hasMore = filteredVisuals.length > initialCount;

  const handleSelectOrg = (org: "all" | CreaOrgId) => {
    setSelectedOrg(org);
    setExpanded(false);
  };

  return (
    <section
      id="creation"
      className="crea-grid-bg relative border-t border-[#E2E8F0] bg-[#F8FAFC]/75 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-5 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="crea-mono mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              {creation.eyebrow}
            </span>
            <h2
              className="crea-display font-extrabold leading-[1.04] text-[#0F172A]"
              style={{ fontSize: "clamp(2.1rem, 4.5vw, 3.8rem)" }}
            >
              {creation.title}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#475569] sm:text-base">
            {creation.intro}
          </p>
        </div>

        {/* ============================================================
            GROUP A: PUBLISHED
           ============================================================ */}
        <div>
          <div className="mb-8 flex items-center gap-3">
            <span className="crea-mono rounded-full bg-[#2563EB] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
              {creation.publishedLabel}
            </span>
            <span className="h-px flex-1 bg-[#DBEAFE]" aria-hidden="true" />
          </div>

          {/* A1. Visual Design miniature grid */}
          <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-[0_14px_34px_-26px_rgba(15,23,42,0.16)] sm:p-7">
            <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h3 className="crea-display text-xl font-extrabold text-[#0F172A] sm:text-2xl">
                  {creation.visuals.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  {creation.visuals.text}
                </p>
              </div>

              {/* Small brand filter chips only (no type filters) */}
              <div
                role="group"
                aria-label={creation.visuals.title}
                className="flex flex-wrap items-center gap-1.5"
              >
                <button
                  type="button"
                  onClick={() => handleSelectOrg("all")}
                  aria-pressed={selectedOrg === "all"}
                  className={`crea-mono rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                    selectedOrg === "all"
                      ? "bg-[#2563EB] text-white"
                      : "border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#2563EB] hover:text-[#2563EB]"
                  }`}
                >
                  {creation.visuals.all} ({brandCounts.all ?? 0})
                </button>

                {presentBrands.map((brand) => {
                  const active = selectedOrg === brand;
                  return (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => handleSelectOrg(brand)}
                      aria-pressed={active}
                      className={`crea-mono rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                        active
                          ? "bg-[#2563EB] text-white"
                          : "border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#2563EB] hover:text-[#2563EB]"
                      }`}
                    >
                      {creation.orgs[brand]} ({brandCounts[brand] ?? 0})
                    </button>
                  );
                })}
              </div>
            </div>

            <CreaThumbnailGrid
              items={visibleVisuals}
              lightboxItems={filteredVisuals}
              lang={lang}
              dict={dict}
              onOpenLightbox={onOpenLightbox}
            />

            {hasMore && (
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#2563EB] bg-white px-6 py-2.5 text-xs font-semibold text-[#2563EB] transition-colors hover:bg-[#2563EB] hover:text-white sm:text-sm"
                >
                  {expanded ? (
                    <>
                      <span>{creation.visuals.less}</span>
                      <ChevronUp className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      <span>{creation.visuals.more}</span>
                      <span className="crea-mono text-xs opacity-75">
                        ({filteredVisuals.length})
                      </span>
                      <ChevronDown className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* A2. Videos (7 small vertical poster thumbnails) */}
          <div className="mt-6 rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-[0_14px_34px_-26px_rgba(15,23,42,0.16)] sm:p-7">
            <div className="mb-5 flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="crea-display text-xl font-extrabold text-[#0F172A] sm:text-2xl">
                  {creation.videos.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                  {creation.videos.text}
                </p>
              </div>
              <span className="crea-mono shrink-0 text-xs font-semibold text-[#2563EB]">
                {String(allVideos.length).padStart(2, "0")}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:grid-cols-7">
              {allVideos.map((video, idx) => {
                const alt = formatMediaAlt(video, dict, lang);
                const orgName = getOrgLabel(video, dict);
                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => onOpenLightbox(allVideos, idx)}
                    aria-label={alt}
                    className="group relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#0F172A] text-left transition-all duration-200 hover:border-[#2563EB] hover:shadow-[0_12px_26px_-14px_rgba(37,99,235,0.5)]"
                  >
                    <img
                      src={asset(video.poster ?? video.thumb)}
                      alt={alt}
                      width={video.width}
                      height={video.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover opacity-90 transition-transform duration-300 ease-out group-hover:scale-[1.05] group-hover:opacity-100"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/15 to-transparent"
                    />

                    {/* Play badge */}
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 top-1/2 inline-flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#2563EB]/95 text-white shadow-lg transition-transform duration-200 group-hover:scale-110 sm:h-10 sm:w-10"
                    >
                      <Play className="ml-0.5 h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" />
                    </span>

                    <span className="crea-mono absolute inset-x-2 bottom-2 truncate text-[10px] font-medium text-white/95">
                      {orgName}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ============================================================
            GROUP B: THE WORK BEHIND IT (HTML/CSS DRAWN MOCKUPS)
           ============================================================ */}
        <div className="mt-16 sm:mt-20">
          <div className="mb-4 flex items-center gap-3">
            <span className="crea-mono rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1D4ED8]">
              {creation.behindLabel}
            </span>
            <span className="h-px flex-1 bg-[#DBEAFE]" aria-hidden="true" />
          </div>

          <p className="mb-8 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">
            {creation.behindIntro}
          </p>

          {/* B1. Carousels row — full width, 5 drawn 4:5 wireframe slides */}
          <article className="rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-[0_14px_34px_-26px_rgba(15,23,42,0.16)] sm:p-7">
            <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
              <div className="max-w-2xl">
                <h3 className="crea-display text-xl font-extrabold text-[#0F172A] sm:text-2xl">
                  {creation.carousels.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                  {creation.carousels.text}
                </p>
              </div>
              <span className="crea-mono shrink-0 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                {creation.sampleBadge}
              </span>
            </div>

            <div className="flex gap-3.5 overflow-x-auto pb-2 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:pb-0">
              {creation.carousels.steps.map((step, idx) => (
                <div key={step.num} className="w-[200px] shrink-0 lg:w-auto">
                  {/* Drawn 4:5 wireframe slide in light blue */}
                  <div
                    aria-hidden="true"
                    className="flex aspect-[4/5] flex-col justify-between rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]"
                  >
                    {/* Top fake chrome */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                      <span className="h-1.5 w-10 rounded-full bg-[#BFDBFE]" />
                    </div>

                    {/* Center big step numeral + wireframe placeholder bars */}
                    <div className="space-y-2.5">
                      <span className="crea-outline-num block text-4xl">{step.num}</span>

                      {idx === 0 && (
                        <div className="space-y-1.5 pt-1">
                          <div className="h-2.5 w-5/6 rounded-full bg-[#94A3B8]/65" />
                          <div className="h-2.5 w-3/5 rounded-full bg-[#94A3B8]/50" />
                          <div className="h-1.5 w-4/5 rounded-full bg-[#CBD5E1]" />
                        </div>
                      )}

                      {idx === 1 && (
                        <div className="space-y-1.5 pt-1">
                          <div className="h-2 w-3/4 rounded-full bg-[#94A3B8]/60" />
                          <div className="rounded-lg bg-white/85 p-2 space-y-1">
                            <div className="h-1.5 w-full rounded-full bg-[#CBD5E1]" />
                            <div className="h-1.5 w-4/5 rounded-full bg-[#CBD5E1]" />
                          </div>
                        </div>
                      )}

                      {idx === 2 && (
                        <div className="space-y-1.5 pt-1">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2 w-2 shrink-0 rounded-full bg-[#94A3B8]/70" />
                            <span className="h-1.5 flex-1 rounded-full bg-[#CBD5E1]" />
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="h-2 w-2 shrink-0 rounded-full bg-[#94A3B8]/70" />
                            <span className="h-1.5 w-4/5 rounded-full bg-[#CBD5E1]" />
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="h-2 w-2 shrink-0 rounded-full bg-[#94A3B8]/70" />
                            <span className="h-1.5 w-3/5 rounded-full bg-[#CBD5E1]" />
                          </div>
                        </div>
                      )}

                      {idx === 3 && (
                        <div className="space-y-1.5 pt-1">
                          <div className="rounded-lg border border-[#93C5FD] bg-white p-2 space-y-1">
                            <div className="h-2 w-3/5 rounded-full bg-[#2563EB]/70" />
                            <div className="h-1.5 w-full rounded-full bg-[#CBD5E1]" />
                            <div className="h-1.5 w-4/5 rounded-full bg-[#CBD5E1]" />
                          </div>
                        </div>
                      )}

                      {idx === 4 && (
                        <div className="space-y-2 pt-1">
                          <div className="h-2 w-4/5 rounded-full bg-[#94A3B8]/65" />
                          <div className="h-1.5 w-2/3 rounded-full bg-[#CBD5E1]" />
                          <div className="h-5 w-3/4 rounded-full bg-[#2563EB]" />
                        </div>
                      )}
                    </div>

                    {/* Slide pagination dots */}
                    <div className="flex items-center justify-center gap-1">
                      {creation.carousels.steps.map((dot, dIdx) => (
                        <span
                          key={dot.num}
                          className={`h-1.5 rounded-full ${
                            dIdx === idx ? "w-4 bg-[#2563EB]" : "w-1.5 bg-[#BFDBFE]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Step caption below wireframe */}
                  <div className="mt-3 px-0.5">
                    <h4 className="crea-display text-sm font-extrabold text-[#0F172A] sm:text-[15px]">
                      {step.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* B2–B5. Bento Grid: Calendar (wide), Persona, Brief, Dashboard */}
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
            {/* B2. Editorial Calendar (wide) */}
            <article className="flex flex-col rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-[0_14px_34px_-26px_rgba(15,23,42,0.16)] sm:p-7 md:col-span-2 lg:col-span-12 xl:col-span-8">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <div className="max-w-xl">
                  <h3 className="crea-display text-xl font-extrabold text-[#0F172A] sm:text-2xl">
                    {creation.calendar.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                    {creation.calendar.text}
                  </p>
                </div>
                <span className="crea-mono shrink-0 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                  {creation.sampleBadge}
                </span>
              </div>

              <div className="flex-1 overflow-hidden rounded-2xl border border-[#DBEAFE] bg-[#F8FAFC]">
                {/* Planner window header */}
                <div className="flex items-center justify-between gap-2 border-b border-[#DBEAFE] bg-[#EFF6FF]/85 px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#BFDBFE]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#BFDBFE]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#BFDBFE]" />
                  </div>
                  <span className="crea-mono truncate text-[11px] font-semibold text-[#1D4ED8]">
                    {creation.calendar.brand}
                  </span>
                </div>

                {/* Desktop/tablet table */}
                <div className="hidden md:block">
                  <table className="w-full border-collapse text-left text-xs sm:text-[13px]">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] bg-white/80">
                        {creation.calendar.headers.map((header) => (
                          <th
                            key={header}
                            scope="col"
                            className="crea-mono px-2.5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B] lg:px-3.5"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0] bg-white">
                      {creation.calendar.rows.map((row, rIdx) => (
                        <tr key={row.day} className="transition-colors hover:bg-[#EFF6FF]/40">
                          <td className="whitespace-nowrap px-2.5 py-2.5 font-semibold text-[#0F172A] lg:px-3.5 lg:py-3">
                            {row.day}
                          </td>
                          <td className="whitespace-nowrap px-2.5 py-2.5 lg:px-3.5 lg:py-3">
                            <span
                              className={`crea-mono inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${getChannelPillClass(row.channel)}`}
                            >
                              {row.channel}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-2.5 py-2.5 text-[#475569] lg:px-3.5 lg:py-3">
                            {row.format}
                          </td>
                          <td className="px-2.5 py-2.5 text-[#0F172A] lg:px-3.5 lg:py-3">
                            {row.topic}
                          </td>
                          <td className="whitespace-nowrap px-2.5 py-2.5 lg:px-3.5 lg:py-3">
                            <span
                              className={`crea-mono inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${GOAL_PILL_STYLES[rIdx % GOAL_PILL_STYLES.length]}`}
                            >
                              {row.goal}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile stacked day cards (zero horizontal overflow) */}
                <div className="grid grid-cols-1 gap-2.5 p-3 md:hidden">
                  {creation.calendar.rows.map((row, rIdx) => (
                    <div
                      key={row.day}
                      className="rounded-xl border border-[#E2E8F0] bg-white p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="crea-display text-sm font-extrabold text-[#0F172A]">
                          {row.day}
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`crea-mono rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${getChannelPillClass(row.channel)}`}
                          >
                            {row.channel}
                          </span>
                          <span
                            className={`crea-mono rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${GOAL_PILL_STYLES[rIdx % GOAL_PILL_STYLES.length]}`}
                          >
                            {row.goal}
                          </span>
                        </div>
                      </div>
                      <p className="mt-2 text-sm font-medium text-[#0F172A]">{row.topic}</p>
                      <p className="crea-mono mt-1.5 text-[11px] text-[#64748B]">{row.format}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            {/* B3. Persona */}
            <article className="flex flex-col rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-[0_14px_34px_-26px_rgba(15,23,42,0.16)] sm:p-7 md:col-span-1 lg:col-span-6 xl:col-span-4">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="crea-display text-xl font-extrabold text-[#0F172A] sm:text-2xl">
                    {creation.persona.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                    {creation.persona.text}
                  </p>
                </div>
                <span className="crea-mono shrink-0 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                  {creation.sampleBadge}
                </span>
              </div>

              <div className="flex-1 rounded-2xl border border-[#DBEAFE] bg-[#F8FAFC] p-4">
                <div className="mb-4 flex items-center gap-3.5 border-b border-[#DBEAFE] pb-4">
                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#BFDBFE] bg-[#DBEAFE] text-[#2563EB]"
                  >
                    <User className="h-5 w-5" />
                  </div>
                  <p className="crea-display text-base font-extrabold leading-snug text-[#0F172A]">
                    {creation.persona.name}
                  </p>
                </div>

                <dl className="divide-y divide-[#E2E8F0]">
                  {creation.persona.fields.map((field) => (
                    <div key={field.label} className="py-2.5 first:pt-0 last:pb-0">
                      <dt className="crea-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                        {field.label}
                      </dt>
                      <dd className="mt-0.5 text-[13px] leading-snug text-[#0F172A]">
                        {field.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>

            {/* B4. Campaign Brief */}
            <article className="flex flex-col rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-[0_14px_34px_-26px_rgba(15,23,42,0.16)] sm:p-7 md:col-span-1 lg:col-span-6 xl:col-span-5">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="crea-display text-xl font-extrabold text-[#0F172A] sm:text-2xl">
                    {creation.brief.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                    {creation.brief.text}
                  </p>
                </div>
                <span className="crea-mono shrink-0 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                  {creation.sampleBadge}
                </span>
              </div>

              <div className="flex-1 overflow-hidden rounded-2xl border border-[#DBEAFE] bg-white">
                <div className="flex items-center gap-2 border-b border-[#DBEAFE] bg-[#EFF6FF]/85 px-4 py-2.5">
                  <FileText className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <span className="crea-mono truncate text-[11px] font-semibold text-[#1D4ED8]">
                    {creation.brief.campaign}
                  </span>
                </div>

                <dl className="divide-y divide-[#E2E8F0] px-4 py-1">
                  {creation.brief.fields.map((field) => (
                    <div
                      key={field.label}
                      className="grid grid-cols-1 gap-0.5 py-2.5 sm:grid-cols-[120px_1fr] sm:items-baseline sm:gap-3"
                    >
                      <dt className="crea-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                        {field.label}
                      </dt>
                      <dd className="text-[13px] leading-snug text-[#0F172A]">{field.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>

            {/* B5. Results Tracking Dashboard */}
            <article className="flex flex-col rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-[0_14px_34px_-26px_rgba(15,23,42,0.16)] sm:p-7 md:col-span-2 lg:col-span-12 xl:col-span-7">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <div className="max-w-xl">
                  <h3 className="crea-display text-xl font-extrabold text-[#0F172A] sm:text-2xl">
                    {creation.dashboard.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                    {creation.dashboard.text}
                  </p>
                </div>
                <span className="crea-mono shrink-0 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                  {creation.sampleBadge}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 rounded-2xl border border-[#DBEAFE] bg-[#F8FAFC] p-4">
                {/* Period bar */}
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                  <span className="crea-mono text-[11px] font-semibold text-[#1D4ED8]">
                    {creation.dashboard.period}
                  </span>
                </div>

                {/* 4 KPI tiles */}
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {creation.dashboard.kpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-3"
                    >
                      <span className="text-[11px] font-medium leading-tight text-[#64748B]">
                        {kpi.label}
                      </span>
                      <p className="crea-display mt-2 whitespace-nowrap text-lg font-extrabold leading-none text-[#0F172A] sm:text-2xl">
                        {kpi.value}
                      </p>
                      <span className="crea-mono mt-2 inline-flex w-fit rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                        {kpi.trend}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Purely decorative SVG bar + line trend graphic (no extra data claims) */}
                <div
                  aria-hidden="true"
                  className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-3"
                >
                  <svg
                    viewBox="0 0 360 72"
                    className="h-16 w-full"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <line x1="0" y1="68" x2="360" y2="68" stroke="#E2E8F0" strokeWidth="1" />
                    <line x1="0" y1="45" x2="360" y2="45" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="0" y1="22" x2="360" y2="22" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />

                    <rect x="12" y="46" width="22" height="22" rx="4" fill="#DBEAFE" />
                    <rect x="64" y="40" width="22" height="28" rx="4" fill="#DBEAFE" />
                    <rect x="116" y="43" width="22" height="25" rx="4" fill="#BFDBFE" />
                    <rect x="168" y="31" width="22" height="37" rx="4" fill="#BFDBFE" />
                    <rect x="220" y="26" width="22" height="42" rx="4" fill="#93C5FD" />
                    <rect x="272" y="19" width="22" height="49" rx="4" fill="#60A5FA" />
                    <rect x="324" y="10" width="22" height="58" rx="4" fill="#2563EB" />

                    <path
                      d="M23 44 L75 37 L127 40 L179 28 L231 23 L283 16 L335 9"
                      stroke="#1D4ED8"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="335" cy="9" r="3.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
                  </svg>
                </div>

                {/* Keep / Adjust */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/70 p-3.5">
                    <span className="crea-mono block text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700">
                      {creation.dashboard.keepLabel}
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-[#0F172A] sm:text-[13px]">
                      {creation.dashboard.keep}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]/85 p-3.5">
                    <span className="crea-mono block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1D4ED8]">
                      {creation.dashboard.adjustLabel}
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-[#0F172A] sm:text-[13px]">
                      {creation.dashboard.adjust}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
