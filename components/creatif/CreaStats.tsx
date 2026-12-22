"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CreaDictionary } from "@/lib/creatif-types";

type CreaStatsProps = {
  stats: CreaDictionary["stats"];
};

function parseStatValue(raw: string): { prefix: string; num: number; suffix: string } | null {
  const match = raw.match(/^([^0-9]*)(\d+(?:[.,]\d+)?)(.*)$/);
  if (!match) return null;
  const num = Number(match[2].replace(",", "."));
  if (Number.isNaN(num)) return null;
  return {
    prefix: match[1] ?? "",
    num,
    suffix: match[3] ?? "",
  };
}

export function CreaStats({ stats }: CreaStatsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const valueEls = section.querySelectorAll<HTMLElement>("[data-stat-value]");
      valueEls.forEach((el) => {
        const raw = el.dataset.statValue ?? "";
        const parsed = parseStatValue(raw);
        if (!parsed) return;

        const counter = { current: 0 };
        el.textContent = `${parsed.prefix}0${parsed.suffix}`;

        gsap.to(counter, {
          current: parsed.num,
          duration: 1.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${parsed.prefix}${Math.round(counter.current)}${parsed.suffix}`;
          },
        });
      });

      gsap.fromTo(
        section.querySelectorAll<HTMLElement>("[data-stat-card]"),
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="relative border-y border-[#DBEAFE] bg-[#EFF6FF] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="crea-display max-w-2xl text-2xl font-extrabold text-[#0F172A] sm:text-3xl lg:text-4xl">
            {stats.title}
          </h2>
          <span className="crea-mono text-xs uppercase tracking-[0.2em] text-[#2563EB]">
            01 — 0{stats.items.length}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.items.map((item, idx) => (
            <div
              key={`${item.source}-${idx}`}
              data-stat-card
              className="group flex flex-col justify-between rounded-3xl border border-[#DBEAFE] bg-white p-6 shadow-[0_14px_34px_-24px_rgba(37,99,235,0.28)] transition-transform duration-300 hover:-translate-y-1 xl:p-7"
            >
              <div>
                <div className="mb-5 flex items-center justify-between gap-2">
                  <span className="crea-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
                    {item.source}
                  </span>
                  <span className="crea-mono shrink-0 text-[11px] text-[#94A3B8]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <p
                  data-stat-value={item.value}
                  className="crea-display whitespace-nowrap font-extrabold leading-none text-[#2563EB]"
                  style={{ fontSize: "clamp(2.15rem, 2.75vw, 2.95rem)" }}
                >
                  {item.value}
                </p>
              </div>

              <p className="mt-5 text-sm font-medium leading-snug text-[#0F172A] sm:text-[15px]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
