"use client";

import { useEffect, useMemo, useRef } from "react";
import type { CreaDictionary } from "@/lib/creatif-types";
import { creaScrollPhysics } from "./crea-scroll-store";

type CreaSkillsProps = {
  skills: CreaDictionary["skills"];
};

export function CreaSkills({ skills }: CreaSkillsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const allItems = useMemo(
    () => skills.groups.flatMap((group) => group.items),
    [skills.groups],
  );

  // Velocity-reactive marquee driven cleanly by requestAnimationFrame + Lenis velocity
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

      const velBoost = Math.min(480, Math.abs(creaScrollPhysics.velocity) * 18);
      smoothedBoost += (velBoost - smoothedBoost) * 0.1;

      const speedPxPerSec = 68 + smoothedBoost;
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
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#E2E8F0] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="crea-mono mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              {skills.eyebrow}
            </span>
            <h2
              className="crea-display font-extrabold leading-[1.04] text-[#0F172A]"
              style={{ fontSize: "clamp(2.1rem, 4.4vw, 3.7rem)" }}
            >
              {skills.title}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#475569] sm:text-base">
            {skills.intro}
          </p>
        </div>
      </div>

      {/* Giant velocity-reactive marquee ribbon */}
      <div
        aria-hidden="true"
        className="mb-14 border-y border-[#DBEAFE] bg-[#EFF6FF]/65 py-6 sm:mb-16 sm:py-8"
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
              {allItems.map((label, idx) => (
                <span key={`${dup}-${label}-${idx}`} className="inline-flex items-center">
                  <span
                    className={`px-5 text-2xl sm:px-7 sm:text-4xl ${
                      idx % 3 === 1
                        ? "crea-serif text-[#2563EB]"
                        : "crea-display font-extrabold text-[#0F172A]"
                    }`}
                  >
                    {label}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#2563EB]/45" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 4 skill group columns */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {skills.groups.map((group, idx) => (
            <div
              key={group.title}
              className="flex flex-col rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-[0_12px_28px_-24px_rgba(15,23,42,0.18)]"
            >
              <div className="mb-5 flex items-start justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                <h3 className="crea-display min-w-0 flex-1 text-[15px] font-extrabold leading-snug text-[#0F172A] xl:text-base">
                  {group.title}
                </h3>
                <span className="crea-mono shrink-0 pt-0.5 text-xs font-semibold text-[#2563EB]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#DBEAFE] bg-[#EFF6FF]/75 px-3.5 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white sm:text-[13px]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
