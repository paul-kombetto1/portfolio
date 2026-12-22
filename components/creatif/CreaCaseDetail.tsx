"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import type { CreaCase, CreaDictionary, CreaLang } from "@/lib/creatif-types";
import type { CreaMedia } from "@/content/creatif/media";
import { asset } from "@/lib/asset";
import { formatMediaAlt, getOrgLabel } from "@/lib/creatif-content";
import { CreaMotion } from "./CreaMotion";
import { CreaCursor } from "./CreaCursor";
import { CreaNav } from "./CreaNav";
import { CreaContact } from "./CreaContact";
import { CreaLightbox } from "./CreaLightbox";
import { CreaThumbnailGrid } from "./CreaThumbnailGrid";

type CreaCaseDetailProps = {
  lang: CreaLang;
  dict: CreaDictionary;
  item: CreaCase;
  caseIndex: number;
  nextCase: CreaCase;
  images: CreaMedia[];
  videos: CreaMedia[];
};

type LightboxState = {
  items: CreaMedia[];
  index: number | null;
};

export function CreaCaseDetail({
  lang,
  dict,
  item,
  caseIndex,
  nextCase,
  images,
  videos,
}: CreaCaseDetailProps) {
  const [lightbox, setLightbox] = useState<LightboxState>({ items: [], index: null });
  const { labels } = dict.cases;
  const chapterNum = String(caseIndex + 1).padStart(2, "0");

  const handleOpenLightbox = useCallback((items: CreaMedia[], startIndex: number) => {
    setLightbox({ items, index: startIndex });
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightbox((prev) => ({ ...prev, index: null }));
  }, []);

  const handleChangeLightboxIndex = useCallback((nextIndex: number) => {
    setLightbox((prev) => ({ ...prev, index: nextIndex }));
  }, []);

  return (
    <>
      <CreaMotion />
      <CreaCursor />
      <CreaNav lang={lang} nav={dict.nav} caseSlug={item.slug} />

      <main id="top" className="relative z-10 bg-white pt-16">
        {/* Hero header block */}
        <section className="crea-grid-bg crea-grain relative overflow-x-clip border-b border-[#E2E8F0] bg-white pb-14 pt-10 sm:pb-20 sm:pt-14">
          <div
            aria-hidden="true"
            className="crea-outline-num-soft pointer-events-none absolute right-6 top-8 hidden select-none lg:block"
            style={{ fontSize: "clamp(8rem, 15vw, 14rem)" }}
          >
            {chapterNum}
          </div>

          <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
            <Link
              href={`/creatif/${lang}/#work`}
              className="crea-mono inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-white px-4 py-2 text-xs font-semibold text-[#2563EB] shadow-sm transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{labels.back}</span>
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-2.5 sm:mt-10">
              <span
                className="crea-outline-num mr-1"
                style={{ fontSize: "clamp(2.2rem, 3.8vw, 3.2rem)" }}
              >
                {chapterNum}
              </span>
              <span className="crea-mono rounded-full bg-[#2563EB] px-3.5 py-1 text-xs font-semibold text-white">
                {item.orgName}
              </span>
              <span className="crea-mono text-xs text-[#CBD5E1]" aria-hidden="true">
                ·
              </span>
              <span className="crea-mono rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
                {item.year}
              </span>
            </div>

            <h1
              className="crea-display mt-5 max-w-4xl font-extrabold leading-[1.05] text-[#0F172A]"
              style={{ fontSize: "clamp(2rem, 4.6vw, 3.75rem)" }}
            >
              {item.title}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
              {item.tagline}
            </p>

            <div className="mt-7 inline-flex flex-wrap items-center gap-2 rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/75 px-4 py-2.5">
              <span className="crea-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
                {labels.role}
              </span>
              <span className="text-[#CBD5E1]" aria-hidden="true">
                ·
              </span>
              <span className="text-sm font-semibold text-[#0F172A]">{item.role}</span>
            </div>
          </div>
        </section>

        {/* Narrative body: context, challenge, strategy, results, lesson, extra */}
        <article className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Context + Challenge */}
            <div className="space-y-8 lg:col-span-5">
              <section className="space-y-2.5">
                <h2 className="crea-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                  {labels.context}
                </h2>
                <p className="text-[15px] leading-relaxed text-[#475569] sm:text-base">
                  {item.context}
                </p>
              </section>

              <section className="rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/60 p-5 space-y-2">
                <h2 className="crea-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                  {labels.challenge}
                </h2>
                <p className="text-[15px] font-medium leading-relaxed text-[#0F172A] sm:text-base">
                  {item.challenge}
                </p>
              </section>

              {/* Lesson quote */}
              <blockquote className="rounded-2xl border-l-4 border-[#2563EB] bg-[#EFF6FF]/50 px-5 py-4">
                <span className="crea-mono mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                  {labels.lesson}
                </span>
                <p className="crea-serif text-2xl leading-snug text-[#0F172A] sm:text-[26px]">
                  « {item.lesson} »
                </p>
              </blockquote>

              {item.extra && (
                <p className="rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3.5 text-sm leading-relaxed text-[#475569]">
                  {item.extra}
                </p>
              )}
            </div>

            {/* Strategy + Results */}
            <div className="space-y-10 lg:col-span-7">
              <section className="space-y-4">
                <h2 className="crea-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                  {labels.strategy}
                </h2>
                <ol className="space-y-3.5">
                  {item.strategy.map((step, sIdx) => (
                    <li
                      key={sIdx}
                      className="flex items-start gap-3.5 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-sm leading-relaxed text-[#475569] sm:text-[15px]"
                    >
                      <span className="crea-mono mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[11px] font-semibold text-[#2563EB]">
                        {String(sIdx + 1).padStart(2, "0")}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="space-y-4">
                <h2 className="crea-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                  {labels.results}
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {item.results.map((res, rIdx) => (
                    <div
                      key={rIdx}
                      className="rounded-3xl border border-[#DBEAFE] bg-[#EFF6FF] p-6"
                    >
                      <p
                        className="crea-display whitespace-nowrap font-extrabold leading-none text-[#2563EB]"
                        style={{ fontSize: "clamp(2rem, 3.2vw, 2.75rem)" }}
                      >
                        {res.value}
                      </p>
                      <p className="mt-3 text-sm font-medium leading-snug text-[#0F172A]">
                        {res.label}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </article>

        {/* All visuals of this org as the same dense miniature thumbnail grid */}
        {images.length > 0 && (
          <section className="border-t border-[#E2E8F0] bg-[#F8FAFC]/75 py-14 sm:py-20">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className="mb-6 flex items-baseline justify-between gap-4">
                <h2 className="crea-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                  {labels.visuals}
                </h2>
                <span className="crea-mono text-xs font-semibold text-[#2563EB]">
                  {String(images.length).padStart(2, "0")}
                </span>
              </div>

              <CreaThumbnailGrid
                items={images}
                lang={lang}
                dict={dict}
                onOpenLightbox={handleOpenLightbox}
              />
            </div>
          </section>
        )}

        {/* Org videos, if any */}
        {videos.length > 0 && (
          <section className="border-t border-[#E2E8F0] bg-white py-14 sm:py-20">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className="mb-6 flex items-baseline justify-between gap-4">
                <h2 className="crea-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                  {labels.videos}
                </h2>
                <span className="crea-mono text-xs font-semibold text-[#2563EB]">
                  {String(videos.length).padStart(2, "0")}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7">
                {videos.map((video, idx) => {
                  const alt = formatMediaAlt(video, dict, lang);
                  const orgName = getOrgLabel(video, dict);
                  return (
                    <button
                      key={video.id}
                      type="button"
                      onClick={() => handleOpenLightbox(videos, idx)}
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
                      <span
                        aria-hidden="true"
                        className="absolute left-1/2 top-1/2 inline-flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#2563EB]/95 text-white shadow-lg transition-transform duration-200 group-hover:scale-110"
                      >
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      </span>
                      <span className="crea-mono absolute inset-x-2 bottom-2 truncate text-[10px] font-medium text-white/95">
                        {orgName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Next case study navigation */}
        <section className="border-t border-[#E2E8F0] bg-[#EFF6FF]/45 py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <Link
              href={`/creatif/${lang}/cas/${nextCase.slug}/`}
              className="group flex flex-col justify-between gap-4 rounded-3xl border border-[#DBEAFE] bg-white p-6 shadow-[0_14px_34px_-26px_rgba(37,99,235,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB] sm:flex-row sm:items-center sm:p-8"
            >
              <div>
                <span className="crea-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                  {labels.next}
                </span>
                <p className="crea-mono mt-2 text-xs text-[#64748B]">
                  {nextCase.orgName} · {nextCase.year}
                </p>
                <p className="crea-display mt-1 text-xl font-extrabold text-[#0F172A] transition-colors group-hover:text-[#2563EB] sm:text-2xl">
                  {nextCase.title}
                </p>
              </div>

              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </section>

        <CreaContact contact={dict.contact} />
      </main>

      <CreaLightbox
        lang={lang}
        dict={dict}
        items={lightbox.items}
        activeIndex={lightbox.index}
        onClose={handleCloseLightbox}
        onChangeIndex={handleChangeLightboxIndex}
      />
    </>
  );
}
