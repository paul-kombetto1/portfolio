import type { ReactNode } from "react";
import { Emph } from "./Emph";

interface SectionHeadProps {
  num: string;
  label: string;
  title: string;
  intro?: string;
  inverted?: boolean;
  aside?: ReactNode;
  className?: string;
}

export function SectionHead({
  num,
  label,
  title,
  intro,
  inverted = false,
  aside,
  className = "mb-14 lg:mb-20",
}: SectionHeadProps) {
  return (
    <div className={`flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between ${className}`}>
      <div className="min-w-0">
        <div
          data-reveal
          className={`inline-flex items-center gap-3 font-sans text-sm font-medium ${inverted ? "text-white/80" : "text-[#2563EB]"
            }`}
        >
          <span
            className={`h-px w-6 ${inverted ? "bg-white/60" : "bg-[#2563EB]"}`}
            aria-hidden="true"
          />
          <span>
            {num} · {label}
          </span>
        </div>

        <h2
          data-split
          className={`mt-4 max-w-3xl font-eng text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-6xl text-balance ${inverted ? "text-white" : "text-[#0A1633]"
            }`}
        >
          <Emph text={title} emClassName={inverted ? "text-[#BFDBFE]" : "text-[#2563EB]"} />
        </h2>

        {intro ? (
          <p
            data-reveal
            data-reveal-delay="0.1"
            className={`mt-5 max-w-2xl text-balance text-[17px] leading-relaxed ${inverted ? "text-white/80" : "text-[#475569]"
              }`}
          >
            {intro}
          </p>
        ) : null}
      </div>

      {aside ? (
        <div data-reveal className="shrink-0 lg:text-right">
          {aside}
        </div>
      ) : null}
    </div>
  );
}
