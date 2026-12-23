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
  const contentRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const pinEl = pinWrapperRef.current;
    const contentEl = contentRef.current;
    const trackEl = trackRef.current;
    if (!pinEl || !contentEl || !trackEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",
      () => {
        let tween: gsap.core.Tween | null = null;
        let pinned = false;
        let resizeTimer: number | null = null;
        let cancelled = false;

        const getScrollAmount = () => {
          const viewportWidth = trackEl.parentElement?.clientWidth ?? pinEl.clientWidth;
          const trailingGap = 16;
          return Math.max(0, trackEl.scrollWidth - viewportWidth + trailingGap);
        };

        const teardownPin = () => {
          if (tween) {
            tween.scrollTrigger?.kill();
            tween.kill();
            tween = null;
          }
          gsap.set(trackEl, { clearProps: "transform" });
          pinEl.dataset.pinned = "false";
          pinned = false;
          setActiveIndex(0);
          if (progressRef.current) {
            progressRef.current.style.transform = "scaleX(0.06)";
          }
        };

        const contentFitsViewport = () => {
          const computed = window.getComputedStyle(pinEl);
          const padY =
            (parseFloat(computed.paddingTop) || 0) +
            (parseFloat(computed.paddingBottom) || 0);
          const totalContentHeight = Math.ceil(contentEl.scrollHeight + padY);
          const pinOverflows = !pinned && pinEl.scrollHeight > window.innerHeight + 1;
          return !pinOverflows && totalContentHeight <= window.innerHeight + 1;
        };

        const mountPin = () => {
          const scrollAmount = getScrollAmount();
          if (scrollAmount <= 0) {
            teardownPin();
            return;
          }

          tween = gsap.to(trackEl, {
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
          pinned = true;
        };

        const evaluatePin = (shouldRefresh: boolean) => {
          if (cancelled) return;

          if (pinned) {
            if (!contentFitsViewport()) {
              teardownPin();
              if (shouldRefresh) ScrollTrigger.refresh();
            }
            return;
          }

          // Synchronously test the 100svh pinned layout before creating the ScrollTrigger.
          pinEl.dataset.pinned = "true";
          if (!contentFitsViewport()) {
            pinEl.dataset.pinned = "false";
            return;
          }

          mountPin();
          if (shouldRefresh) ScrollTrigger.refresh();
        };

        evaluatePin(false);

        const onResize = () => {
          if (resizeTimer !== null) window.clearTimeout(resizeTimer);
          resizeTimer = window.setTimeout(() => {
            resizeTimer = null;
            evaluatePin(true);
          }, 120);
        };

        window.addEventListener("resize", onResize, { passive: true });

        if (typeof document !== "undefined" && document.fonts?.ready) {
          document.fonts.ready.then(() => {
            if (cancelled) return;
            const wasPinned = pinned;
            evaluatePin(true);
            if (wasPinned && pinned) {
              ScrollTrigger.refresh();
            }
          });
        }

        return () => {
          cancelled = true;
          if (resizeTimer !== null) window.clearTimeout(resizeTimer);
          window.removeEventListener("resize", onResize);
          teardownPin();
        };
      },
    );

    return () => {
      mm.revert();
    };
  }, [method.steps.length]);

  const totalStr = String(method.steps.length).padStart(2, "0");
  const activeStr = String(activeIndex + 1).padStart(2, "0");

  return (
    <section
      id="method"
      ref={sectionRef}
      className="crea-grid-bg relative overflow-x-clip bg-white"
    >
      <div
        ref={pinWrapperRef}
        className="crea-method-pin mx-auto flex max-w-7xl flex-col px-5 py-16 sm:px-8 sm:py-20 lg:py-24"
      >
        <div ref={contentRef} className="my-auto flex w-full min-w-0 flex-col">
          {/* Header */}
          <div className="crea-method-header mb-10 flex flex-col gap-5 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="crea-mono mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                {method.eyebrow}
              </span>
              <h2 className="crea-display crea-method-heading font-extrabold leading-[1.05] text-[#0F172A]">
                {method.title}
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#475569] sm:text-base">
              {method.intro}
            </p>
          </div>

          {/* Cards: responsive grid by default, pinned horizontal track when viewport fits */}
          <div className="relative w-full min-w-0">
            <div
              ref={trackRef}
              className="crea-method-track grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
            >
              {method.steps.map((step, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <article
                    key={step.num}
                    className={`crea-method-card flex min-w-0 flex-col justify-between rounded-3xl border bg-white p-6 transition-colors duration-300 sm:p-8 ${
                      isCurrent
                        ? "border-[#2563EB]/45 shadow-[0_24px_48px_-28px_rgba(37,99,235,0.28)]"
                        : "border-[#E2E8F0] shadow-[0_12px_30px_-22px_rgba(15,23,42,0.14)]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="crea-outline-num crea-method-num">
                        {step.num}
                      </span>
                      <span className="crea-mono rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-[11px] font-semibold text-[#2563EB]">
                        {step.num} / {totalStr}
                      </span>
                    </div>

                    <div className="crea-method-card-body mt-7 space-y-2.5">
                      <h3 className="crea-display crea-method-card-title text-2xl font-extrabold text-[#0F172A] sm:text-[26px]">
                        {step.title}
                      </h3>
                      <p className="crea-method-card-text text-sm leading-relaxed text-[#475569] sm:text-[15px]">
                        {step.text}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Desktop horizontal scroll progress bar (shown only when pinned) */}
          <div className="crea-method-progress mt-10 hidden items-center gap-5">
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
      </div>
    </section>
  );
}
