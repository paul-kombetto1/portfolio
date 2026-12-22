"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowUpRight } from "lucide-react";
import type { CreaDictionary, CreaService } from "@/lib/creatif-types";

type CreaServicesProps = {
  services: CreaDictionary["services"];
};

function MagneticServiceCard({ service, index }: { service: CreaService; index: number }) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const xToRef = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
  const yToRef = useRef<ReturnType<typeof gsap.quickTo> | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    xToRef.current = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    yToRef.current = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

    return () => {
      xToRef.current = null;
      yToRef.current = null;
      gsap.set(el, { x: 0, y: 0 });
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || !xToRef.current || !yToRef.current) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    xToRef.current(relX * 16);
    yToRef.current(relY * 14);
  };

  const handleMouseLeave = () => {
    xToRef.current?.(0);
    yToRef.current?.(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-white p-7 shadow-[0_14px_34px_-24px_rgba(15,23,42,0.18)] transition-colors duration-300 hover:border-[#2563EB] hover:bg-[#EFF6FF]/40 sm:p-8"
    >
      <div className="mb-8 flex items-center justify-between">
        <span className="crea-mono inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DBEAFE] bg-[#EFF6FF] text-xs font-semibold text-[#2563EB] transition-colors duration-300 group-hover:bg-[#2563EB] group-hover:text-white">
          {String(index + 1).padStart(2, "0")}
        </span>
        <ArrowUpRight className="h-5 w-5 text-[#94A3B8] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2563EB]" />
      </div>

      <div>
        <h3 className="crea-display text-xl font-extrabold text-[#0F172A] sm:text-2xl">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-[15px]">
          {service.text}
        </p>
      </div>
    </div>
  );
}

export function CreaServices({ services }: CreaServicesProps) {
  return (
    <section
      id="services"
      className="crea-grid-bg relative border-t border-[#E2E8F0] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-3xl">
          <span className="crea-mono mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            {services.eyebrow}
          </span>
          <h2
            className="crea-display font-extrabold leading-[1.05] text-[#0F172A]"
            style={{ fontSize: "clamp(2rem, 4.2vw, 3.5rem)" }}
          >
            {services.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.items.map((service, idx) => (
            <MagneticServiceCard key={service.title} service={service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
