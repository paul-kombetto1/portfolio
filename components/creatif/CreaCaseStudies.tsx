"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CreaCase, CreaDictionary, CreaLang } from "@/lib/creatif-types";
import type { CreaMedia } from "@/content/creatif/media";
import { asset } from "@/lib/asset";
import { formatMediaAlt, getCatLabel, getOrgLabel } from "@/lib/creatif-content";
import { CreaCarouselDeck } from "./CreaCarouselDeck";

type CreaCaseStudiesProps = {
  lang: CreaLang;
  dict: CreaDictionary;
  mediaById: Map<string, CreaMedia>;
  onOpenLightbox: (items: CreaMedia[], startIndex: number) => void;
};

type TiltVisualCardProps = {
  item: CreaMedia;
  alt: string;
  caption: string;
  viewLabel: string;
  offsetClass: string;
  onClick: () => void;
};

function TiltVisualCard({
  item,
  alt,
  caption,
  viewLabel,
  offsetClass,
  onClick,
}: TiltVisualCardProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = "";
    }
  };

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor-label={viewLabel}
      data-case-visual
      className={`crea-tilt-card group relative block w-full overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white text-left shadow-[0_18px_40px_-28px_rgba(15,23,42,0.22)] hover:border-[#93C5FD] hover:shadow-[0_24px_48px_-22px_rgba(37,99,235,0.26)] ${offsetClass}`}
    >
      <div className="aspect-square w-full overflow-hidden bg-[#EFF6FF]">
        <img
          src={asset(item.thumb)}
          alt={alt}
          width={item.width}
          height={item.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-[#E2E8F0] bg-white px-4 py-3">
        <span className="crea-mono truncate text-[11px] font-medium text-[#475569]">
          {caption}
        </span>
        <span className="crea-mono text-[11px] font-semibold text-[#2563EB] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          {viewLabel} ↗
        </span>
      </div>
    </button>
  );
}

export function CreaCaseStudies({
  lang,
  dict,
  mediaById,
  onOpenLightbox,
}: CreaCaseStudiesProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewLabel = lang === "fr" ? "Voir" : "View";

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // Giant parallax chapter numerals
      section.querySelectorAll<HTMLElement>("[data-chapter-num]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 18 },
          {
            yPercent: -22,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("[data-case-chapter]") ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      // Subtle floating scroll parallax on desktop visual columns
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        section.querySelectorAll<HTMLElement>("[data-visual-col='odd']").forEach((col) => {
          gsap.fromTo(
            col,
            { y: 24 },
            {
              y: -28,
              ease: "none",
              scrollTrigger: {
                trigger: col,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const resolveMediaList = (ids: string[]): CreaMedia[] =>
    ids.map((id) => mediaById.get(id)).filter((m): m is CreaMedia => Boolean(m));

  return (
    <section id="work" ref={sectionRef} className="relative bg-white py-20 sm:py-28">
      {/* Section intro */}
      <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:pb-24">
        <span className="crea-mono mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          {dict.cases.eyebrow}
        </span>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h2
            className="crea-display max-w-3xl font-extrabold leading-[1.03] text-[#0F172A]"
            style={{ fontSize: "clamp(2.2rem, 4.8vw, 4.1rem)" }}
          >
            {dict.cases.title}
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-[#475569] sm:text-base">
            {dict.cases.intro}
          </p>
        </div>
      </div>

      {/* Case chapters */}
      <div className="divide-y divide-[#E2E8F0]">
        {dict.cases.items.map((item: CreaCase, chapterIdx: number) => {
          const chapterNum = String(chapterIdx + 1).padStart(2, "0");
          const featuredMedia = resolveMediaList(item.featuredIds);
          const carouselMedia = item.carousel ? resolveMediaList(item.carousel.slideIds) : [];
          const evenMedia = featuredMedia.filter((_, idx) => idx % 2 === 0);
          const oddMedia = featuredMedia.filter((_, idx) => idx % 2 === 1);

          return (
            <article
              key={item.slug}
              id={`case-${item.slug}`}
              data-case-chapter
              className="relative overflow-x-clip py-16 sm:py-24 lg:py-28"
            >
              {/* Parallax monumental chapter numeral watermark */}
              <div
                aria-hidden="true"
                data-chapter-num
                className="crea-outline-num-soft pointer-events-none absolute right-4 top-6 hidden select-none lg:block"
                style={{ fontSize: "clamp(9rem, 16vw, 15rem)" }}
              >
                {chapterNum}
              </div>

              <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
                {/* Chapter Header */}
                <div className="mb-12 border-b border-[#E2E8F0] pb-10 lg:mb-16">
                  <div className="mb-5 flex flex-wrap items-center gap-3">
                    <span
                      className="crea-outline-num mr-2"
                      style={{ fontSize: "clamp(2.4rem, 4vw, 3.6rem)" }}
                    >
                      {chapterNum}
                    </span>
                    <span className="crea-mono rounded-full bg-[#2563EB] px-3.5 py-1 text-xs font-semibold text-white">
                      {item.orgName}
                    </span>
                    <span className="crea-mono rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-xs font-medium text-[#1D4ED8]">
                      {item.year}
                    </span>
                    <span className="crea-mono rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs text-[#475569]">
                      {item.role}
                    </span>
                  </div>

                  <h3
                    className="crea-display max-w-4xl font-extrabold leading-[1.06] text-[#0F172A]"
                    style={{ fontSize: "clamp(1.9rem, 3.8vw, 3.25rem)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-base text-[#475569] sm:text-lg">
                    {item.tagline}
                  </p>
                </div>

                {/* Two columns: Sticky editorial brief left + floating parallax visuals right */}
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
                  {/* Left sticky narrative */}
                  <div className="space-y-8 lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
                    <div className="space-y-2">
                      <h4 className="crea-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                        {dict.cases.labels.context}
                      </h4>
                      <p className="text-[15px] leading-relaxed text-[#475569]">{item.context}</p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="crea-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                        {dict.cases.labels.challenge}
                      </h4>
                      <p className="text-[15px] font-medium leading-relaxed text-[#0F172A]">
                        {item.challenge}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="crea-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                        {dict.cases.labels.strategy}
                      </h4>
                      <ol className="space-y-3">
                        {item.strategy.map((step, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-3.5 text-sm leading-relaxed text-[#475569] sm:text-[15px]">
                            <span className="crea-mono mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[11px] font-semibold text-[#2563EB]">
                              {String(sIdx + 1).padStart(2, "0")}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Results */}
                    <div className="space-y-3">
                      <h4 className="crea-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                        {dict.cases.labels.results}
                      </h4>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {item.results.map((res, rIdx) => (
                          <div
                            key={rIdx}
                            className="rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF] p-4"
                          >
                            <p className="crea-display whitespace-nowrap text-[clamp(1.5rem,2.4vw,1.875rem)] font-extrabold text-[#2563EB]">
                              {res.value}
                            </p>
                            <p className="mt-1.5 text-xs leading-snug text-[#0F172A] sm:text-[13px]">
                              {res.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Lesson quote in Instrument Serif italic */}
                    <blockquote className="rounded-2xl border-l-4 border-[#2563EB] bg-[#EFF6FF]/50 px-5 py-4">
                      <span className="crea-mono mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                        {dict.cases.labels.lesson}
                      </span>
                      <p className="crea-serif text-2xl leading-snug text-[#0F172A] sm:text-[26px]">
                        « {item.lesson} »
                      </p>
                    </blockquote>

                    {item.extra && (
                      <p className="rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm leading-relaxed text-[#475569]">
                        {item.extra}
                      </p>
                    )}
                  </div>

                  {/* Right floating visual stack */}
                  <div className="lg:col-span-7">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                      <div className="flex flex-col gap-5 sm:gap-6">
                        {evenMedia.map((media) => {
                          const realIdx = featuredMedia.findIndex((m) => m.id === media.id);
                          return (
                            <TiltVisualCard
                              key={media.id}
                              item={media}
                              alt={formatMediaAlt(media, dict, lang)}
                              caption={`${getOrgLabel(media, dict)} · ${getCatLabel(media, dict)}`}
                              viewLabel={viewLabel}
                              offsetClass=""
                              onClick={() => onOpenLightbox(featuredMedia, realIdx)}
                            />
                          );
                        })}
                      </div>

                      <div data-visual-col="odd" className="flex flex-col gap-5 sm:mt-12 sm:gap-6">
                        {oddMedia.map((media) => {
                          const realIdx = featuredMedia.findIndex((m) => m.id === media.id);
                          return (
                            <TiltVisualCard
                              key={media.id}
                              item={media}
                              alt={formatMediaAlt(media, dict, lang)}
                              caption={`${getOrgLabel(media, dict)} · ${getCatLabel(media, dict)}`}
                              viewLabel={viewLabel}
                              offsetClass=""
                              onClick={() => onOpenLightbox(featuredMedia, realIdx)}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Optional interactive Carousel Anatomy deck */}
                {item.carousel && carouselMedia.length > 0 && (
                  <CreaCarouselDeck
                    lang={lang}
                    dict={dict}
                    labels={dict.cases.labels}
                    carousel={item.carousel}
                    slides={carouselMedia}
                    onOpenLightbox={onOpenLightbox}
                  />
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
