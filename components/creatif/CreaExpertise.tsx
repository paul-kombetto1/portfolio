"use client";

import { useEffect, useMemo, useRef } from "react";
import type { CreaDictionary } from "@/lib/creatif-types";
import { creaScrollPhysics } from "./crea-scroll-store";

type CreaExpertiseProps = {
  expertise: CreaDictionary["expertise"];
};

export function CreaExpertise({ expertise }: CreaExpertiseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const marqueeItems = useMemo(
    () => expertise.pillars.flatMap((pillar) => pillar.items),
    [expertise.pillars],
  );

  // Velocity-reactive marquee driven by requestAnimationFrame + Lenis velocity
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let inView = true;
    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    observer.observe(section);

    let x = 0;
    let smoothedBoost = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (!inView) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth <= 0) return;

      const velBoost = Math.min(440, Math.abs(creaScrollPhysics.velocity) * 16);
      smoothedBoost += (velBoost - smoothedBoost) * 0.1;

      const speedPxPerSec = 62 + smoothedBoost;
      x -= speedPxPerSec * dt;
      if (x <= -halfWidth) {
        x += halfWidth;
      }

      track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="relative overflow-x-clip border-t border-[#E2E8F0] bg-white py-20 sm:py-28"
    >
      {/* Header */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-5 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="crea-mono mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              {expertise.eyebrow}
            </span>
            <h2
              className="crea-display font-extrabold leading-[1.04] text-[#0F172A]"
              style={{ fontSize: "clamp(2rem, 4.2vw, 3.6rem)" }}
            >
              {expertise.title}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#475569] sm:text-base">
            {expertise.intro}
          </p>
        </div>
      </div>

      {/* Velocity-reactive marquee strip */}
      <div
        aria-hidden="true"
        className="mb-12 border-y border-[#DBEAFE] bg-[#EFF6FF]/65 py-4 sm:mb-14 sm:py-6"
      >
        <div
          ref={trackRef}
          className="flex w-max items-center will-change-transform motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2 motion-reduce:px-6"
        >
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className={`flex shrink-0 items-center ${dup === 1 ? "motion-reduce:hidden" : ""}`}
            >
              {marqueeItems.map((label, idx) => (
                <span key={`${dup}-${label}-${idx}`} className="inline-flex items-center">
                  <span
                    className={`px-4 text-xl sm:px-6 sm:text-3xl ${
                      idx % 3 === 1
                        ? "crea-serif text-[#2563EB]"
                        : "crea-display font-extrabold text-[#0F172A]"
                    }`}
                  >
                    {label}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]/45" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3 Pillars + discreet tools line */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 xl:gap-6">
          {expertise.pillars.map((pillar) => (
            <article
              key={pillar.num}
              className="group flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-[0_14px_34px_-26px_rgba(15,23,42,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/55 hover:bg-[#EFF6FF]/35 hover:shadow-[0_24px_48px_-28px_rgba(37,99,235,0.28)] xl:p-8"
            >
              <div>
                <div className="mb-6 flex items-start justify-between gap-3">
                  <span
                    className="crea-outline-num transition-transform duration-300 group-hover:translate-x-0.5"
                    style={{ fontSize: "clamp(3rem, 4.2vw, 4.3rem)" }}
                  >
                    {pillar.num}
                  </span>
                  <span className="crea-mono mt-1 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-[11px] font-semibold text-[#2563EB]">
                    {pillar.num} / {String(expertise.pillars.length).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="crea-display break-normal text-xl font-extrabold leading-tight text-[#0F172A] sm:text-2xl lg:text-[1.3rem] xl:text-[1.6rem]">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-[15px]">
                  {pillar.text}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E2E8F0] pt-5">
                {pillar.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#DBEAFE] bg-[#EFF6FF]/80 px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors group-hover:border-[#BFDBFE] group-hover:bg-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Discreet tools line */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 border-t border-[#E2E8F0] pt-6 text-center sm:justify-start sm:text-left">
          <span className="crea-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
            {expertise.toolsLabel}:
          </span>
          <p className="crea-mono text-xs text-[#64748B] sm:text-[13px]">
            {expertise.tools.map((tool, idx) => (
              <span key={tool}>
                <span className="text-[#475569]">{tool}</span>
                {idx < expertise.tools.length - 1 ? (
                  <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">
                    ·
                  </span>
                ) : null}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
