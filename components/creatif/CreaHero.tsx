"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { CreaDictionary, CreaLang } from "@/lib/creatif-types";
import type { CreaMedia } from "@/content/creatif/media";
import { asset } from "@/lib/asset";
import { formatMediaAlt, parseAccentText } from "@/lib/creatif-content";

const CreaOrbitCanvas = dynamic(() => import("./CreaOrbitCanvas"), {
  ssr: false,
});

type CreaHeroProps = {
  lang: CreaLang;
  dict: CreaDictionary;
  orbitMedia: CreaMedia[];
  portraitMedia?: CreaMedia;
  revealReady: boolean;
  onSelectMedia: (media: CreaMedia) => void;
};

type NetworkInfo = {
  saveData?: boolean;
  effectiveType?: string;
};

function canUseWebGL(): boolean {
  try {
    const testCanvas = document.createElement("canvas");
    return Boolean(testCanvas.getContext("webgl2") || testCanvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function CreaHero({
  lang,
  dict,
  orbitMedia,
  portraitMedia,
  revealReady,
  onSelectMedia,
}: CreaHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const [enable3D, setEnable3D] = useState(false);
  const [orbitReady, setOrbitReady] = useState(false);
  const [ribbonsPaused, setRibbonsPaused] = useState(false);

  const portraitFull = asset(portraitMedia?.full ?? "/media/creatif/portrait-1200.webp");
  const portraitThumb = asset(portraitMedia?.thumb ?? "/media/creatif/portrait-700.webp");
  const viewLabel = lang === "fr" ? "Voir" : "View";

  const titleTokens = useMemo(() => {
    return dict.hero.title
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((rawWord) => parseAccentText(rawWord));
  }, [dict.hero.title]);

  const [ribbonTop, ribbonMid, ribbonBottom] = useMemo(() => {
    const pool = orbitMedia.slice(0, 36);
    const size = Math.max(1, Math.ceil(pool.length / 3));
    return [pool.slice(0, size), pool.slice(size, size * 2), pool.slice(size * 2)];
  }, [orbitMedia]);

  // Decide whether to mount Three.js (desktop fine-pointer, WebGL, no saveData, no reduced-motion)
  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    const slowOrSave = Boolean(
      conn?.saveData || conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g",
    );

    if (isDesktop && finePointer && !reduced && !slowOrSave && canUseWebGL()) {
      setEnable3D(true);
    }
  }, []);

  // Pause CSS fallback ribbons when hero scrolls out of view
  useEffect(() => {
    const el = heroRef.current;
    if (!el || enable3D) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setRibbonsPaused(!(entries[0]?.isIntersecting ?? true));
      },
      { threshold: 0.02 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [enable3D]);

  // Word-by-word title reveal after entry loader completes
  useEffect(() => {
    if (!revealReady || !titleRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wordNodes = titleRef.current.querySelectorAll<HTMLElement>(".crea-word-inner");
    if (reduced) {
      gsap.set(wordNodes, { yPercent: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordNodes,
        { yPercent: 112, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.92,
          stagger: 0.045,
          ease: "power4.out",
        },
      );
    }, heroRef);

    return () => ctx.revert();
  }, [revealReady]);

  const handleOrbitReady = useCallback(() => {
    setOrbitReady(true);
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="crea-grid-bg crea-grain relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-white pt-16 sm:pt-20 lg:h-[100svh] lg:min-h-[660px] lg:max-h-[1040px]"
    >
      {/* Subtle electric-blue studio aura behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[76%] bg-[radial-gradient(ellipse_48%_64%_at_50%_62%,rgba(219,234,254,0.72),rgba(239,246,255,0.28)_48%,transparent_76%)]"
      />

      {/* Top compact monumental heading so full composition fits inside 100vh on 1440x900 & 1280x720 */}
      <div className="relative z-20 mx-auto w-full max-w-7xl shrink-0 px-5 pt-4 text-center sm:px-8 lg:pt-3">
        <div className="mb-2.5 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#DBEAFE] bg-white/90 px-3.5 py-1 shadow-sm backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
          <span className="crea-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
            {dict.hero.eyebrow}
          </span>
          <span className="hidden text-[#CBD5E1] sm:inline">·</span>
          <span className="crea-mono hidden text-[11px] font-medium text-[#0F172A] sm:inline">
            {dict.hero.name}
          </span>
        </div>

        <h1
          ref={titleRef}
          className="crea-display mx-auto max-w-4xl text-balance font-extrabold leading-[1.03] text-[#0F172A]"
          style={{ fontSize: "clamp(2rem, 4.1vw, 3.85rem)" }}
        >
          {titleTokens.map((parts, idx) => (
            <span key={idx} className="crea-word-mask mr-[0.22em] last:mr-0">
              <span className="crea-word-inner">
                {parts.map((part, pIdx) => (
                  <span
                    key={pIdx}
                    className={
                      part.accent
                        ? "crea-serif text-[1.12em] font-normal text-[#2563EB]"
                        : "text-[#0F172A]"
                    }
                  >
                    {part.text}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </h1>
      </div>

      {/* Main 3-column stage (desktop): Left intro+CTAs | Center large portrait + 3D Orbit | Right scroll hint */}
      <div
        className={`relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end lg:min-h-0 ${
          ribbonsPaused ? "crea-ribbon-paused" : ""
        }`}
      >
        {/* Full-stage Three.js 3D orbit ring centered on portrait (desktop) */}
        {enable3D && (
          <div className="absolute inset-0 z-10 hidden lg:block">
            <CreaOrbitCanvas
              orbitMedia={orbitMedia}
              portraitSrc={portraitFull}
              viewLabel={viewLabel}
              onReady={handleOrbitReady}
              onSelectMedia={onSelectMedia}
            />
          </div>
        )}

        {/* Mobile / fallback visual stage with dense miniature ribbons flanking shoulders & chest */}
        {!enable3D && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-4 bottom-48 flex flex-col justify-end gap-2 overflow-hidden pb-6 opacity-90 sm:pb-10 lg:inset-0 lg:pb-[14%]"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 24% 72% at 50% 15%, transparent 0%, rgba(0,0,0,0.08) 54%, rgba(0,0,0,0.85) 86%, #000 100%)",
              maskImage:
                "radial-gradient(ellipse 24% 72% at 50% 15%, transparent 0%, rgba(0,0,0,0.08) 54%, rgba(0,0,0,0.85) 86%, #000 100%)",
            }}
          >
            {[
              { id: "top", items: ribbonTop, track: "crea-ribbon-track-left", duration: "42s" },
              { id: "mid", items: ribbonMid, track: "crea-ribbon-track-right", duration: "48s" },
              { id: "bot", items: ribbonBottom, track: "crea-ribbon-track-left", duration: "54s" },
            ].map((row) => (
              <div
                key={row.id}
                className={row.track}
                style={{ animationDuration: row.duration }}
              >
                {[...row.items, ...row.items].map((item, i) => {
                  const ratio =
                    item.width && item.height
                      ? Math.min(1.55, Math.max(0.7, item.width / item.height))
                      : 1;
                  return (
                    <div
                      key={`${row.id}-${item.id}-${i}`}
                      style={{ aspectRatio: `${ratio}` }}
                      className="mr-2 h-9 shrink-0 overflow-hidden rounded-md border border-[#DBEAFE]/90 bg-white shadow-[0_2px_6px_-2px_rgba(15,23,42,0.14)] sm:h-[42px]"
                    >
                      <img
                        src={asset(item.thumb)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {/* Three-column desktop composition (stacks cleanly on mobile) */}
        <div className="relative z-20 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-end gap-4 px-5 sm:px-8 lg:pointer-events-none lg:h-full lg:grid-cols-12 lg:gap-6">
          {/* Left column: intro + 2 CTA buttons */}
          <div className="order-2 pb-6 lg:pointer-events-auto lg:order-1 lg:col-span-4 lg:pb-8">
            <div className="rounded-3xl border border-[#E2E8F0] bg-white/90 p-5 shadow-[0_14px_34px_-24px_rgba(15,23,42,0.22)] backdrop-blur-md">
              <p className="text-sm leading-relaxed text-[#475569] xl:text-[15px]">
                {dict.hero.intro}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#2563EB]/20 transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
                >
                  <span>{dict.hero.ctaWork}</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#2563EB] bg-white px-5 py-2.5 text-sm font-semibold text-[#2563EB] transition-all hover:-translate-y-0.5 hover:bg-[#EFF6FF]"
                >
                  <span>{dict.hero.ctaContact}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Center column: large portrait (full face & bust); crossfades cleanly to Three.js plane on desktop */}
          <div className="order-1 flex min-h-[300px] items-end justify-center sm:min-h-[380px] lg:order-2 lg:col-span-4 lg:h-full lg:min-h-0">
            <div
              className={`pointer-events-none flex h-full w-full items-end justify-center transition-opacity duration-500 ${
                enable3D && orbitReady ? "lg:opacity-0" : "opacity-100"
              }`}
            >
              <img
                src={portraitFull}
                srcSet={`${portraitThumb} 700w, ${portraitFull} 1200w`}
                sizes="(max-width: 768px) 320px, 520px"
                alt={dict.hero.portraitAlt}
                width={portraitMedia?.width ?? 1200}
                height={portraitMedia?.height ?? 1200}
                className="max-h-[340px] w-auto object-contain object-bottom sm:max-h-[420px] lg:h-[94%] lg:max-h-full"
              />
            </div>

            {enable3D && orbitReady && (
              <span className="sr-only">
                {dict.hero.portraitAlt} —{" "}
                {orbitMedia
                  .map((m) => formatMediaAlt(m, dict, lang))
                  .slice(0, 3)
                  .join(", ")}
              </span>
            )}
          </div>

          {/* Right column: scroll hint */}
          <div className="order-3 hidden lg:pointer-events-auto lg:col-span-4 lg:flex lg:flex-col lg:items-end lg:justify-end lg:pb-8">
            <a
              href="#expertise"
              className="crea-mono inline-flex flex-col items-end gap-3 rounded-2xl border border-[#E2E8F0] bg-white/85 px-4 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#475569] backdrop-blur-md transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
            >
              <span>{dict.hero.scrollHint}</span>
              <span className="relative block h-10 w-[1.5px] overflow-hidden bg-[#DBEAFE]">
                <span className="crea-scroll-line absolute inset-0 bg-[#2563EB]" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
