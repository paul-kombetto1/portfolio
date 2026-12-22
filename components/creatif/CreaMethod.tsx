"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CreaDictionary } from "@/lib/creatif-types";

type CreaMethodProps = {
  method: CreaDictionary["method"];
};

export function CreaMethod({ method }: CreaMethodProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinWrapperRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const pinEl = pinWrapperRef.current;
    const trackEl = trackRef.current;
    if (!pinEl || !trackEl) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const getScrollAmount = () => {
        const containerWidth = pinEl.clientWidth;
        const paddingOffset = 80;
        return Math.max(0, trackEl.scrollWidth - containerWidth + paddingOffset);
      };

      const tween = gsap.to(trackEl, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: pinEl,
          start: "top top",
          end: () => `+=${getScrollAmount() + 260}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${Math.max(0.04, self.progress)})`;
            }
            const idx = Math.min(
              method.steps.length - 1,
              Math.floor(self.progress * method.steps.length),
            );
            setActiveIndex(idx);
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, [method.steps.length]);

  const totalStr = String(method.steps.length).padStart(2, "0");
  const activeStr = String(activeIndex + 1).padStart(2, "0");

  return (
    <section id="method" ref={sectionRef} className="crea-grid-bg relative bg-white">
      <div
        ref={pinWrapperRef}
        className="mx-auto flex max-w-7xl flex-col justify-between px-5 py-20 sm:px-8 lg:min-h-[100svh] lg:justify-center lg:overflow-hidden lg:py-24"
      >
        {/* Header */}
        <div className="mb-10 flex flex-col gap-5 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="crea-mono mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              {method.eyebrow}
            </span>
            <h2
              className="crea-display font-extrabold leading-[1.05] text-[#0F172A]"
              style={{ fontSize: "clamp(2rem, 4.2vw, 3.6rem)" }}
            >
              {method.title}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#475569] sm:text-base">
            {method.intro}
          </p>
        </div>

        {/* Cards track: vertical stack on mobile, pinned horizontal track on desktop */}
        <div className="relative">
          <div
            ref={trackRef}
            className="flex flex-col gap-5 lg:w-max lg:flex-row lg:gap-6 lg:will-change-transform"
          >
            {method.steps.map((step, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <article
                  key={step.num}
                  className={`flex flex-col justify-between rounded-3xl border bg-white p-7 transition-colors duration-300 sm:p-9 lg:min-h-[340px] lg:w-[400px] xl:w-[430px] ${
                    isCurrent
                      ? "border-[#2563EB]/45 shadow-[0_24px_48px_-28px_rgba(37,99,235,0.28)]"
                      : "border-[#E2E8F0] shadow-[0_12px_30px_-22px_rgba(15,23,42,0.14)]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className="crea-outline-num"
                      style={{ fontSize: "clamp(3.6rem, 5vw, 4.8rem)" }}
                    >
                      {step.num}
                    </span>
                    <span className="crea-mono rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-[11px] font-semibold text-[#2563EB]">
                      {step.num} / {totalStr}
                    </span>
                  </div>

                  <div className="mt-8 space-y-3">
                    <h3 className="crea-display text-2xl font-extrabold text-[#0F172A] sm:text-[26px]">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569] sm:text-[15px]">
                      {step.text}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Desktop horizontal scroll progress bar */}
        <div className="mt-10 hidden items-center gap-5 lg:flex">
          <span className="crea-mono text-xs font-semibold text-[#2563EB]">
            {activeStr} / {totalStr}
          </span>
          <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-[#DBEAFE]">
            <div
              ref={progressRef}
              className="absolute inset-y-0 left-0 w-full origin-left bg-[#2563EB]"
              style={{ transform: "scaleX(0.06)" }}
            />
          </div>
          <span className="crea-mono text-[11px] uppercase tracking-[0.18em] text-[#64748B]">
            {method.steps[activeIndex]?.title}
          </span>
        </div>
      </div>
    </section>
  );
}
