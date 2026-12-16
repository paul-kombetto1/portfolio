import Link from "next/link";
import { ArrowDownRight, Download, Mail } from "lucide-react";
import type { Lang } from "@/lib/types";
import type { EngDictionary } from "@/lib/eng-types";
import { asset } from "@/lib/asset";
import { MediaFrame } from "./MediaFrame";

interface HeroSectionProps {
  lang: Lang;
  hero: EngDictionary["hero"];
}

export function HeroSection({ lang, hero }: HeroSectionProps) {
  return (
    <section id="top" data-scene="1" className="relative pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
      <div className="mx-auto max-w-content px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <div
              data-reveal
              className="inline-flex flex-wrap items-center gap-2.5 border border-[#CBD5E1] bg-[#F5F8FF] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#64748B]"
            >
              <span className="eng-pulse-dot h-2 w-2 shrink-0 rounded-full bg-[#2563EB]" aria-hidden="true" />
              <span className="font-medium text-[#2563EB]">{hero.eyebrow}</span>
              <span className="text-[#CBD5E1]" aria-hidden="true">
                //
              </span>
              <span className="text-[#334155]">{hero.availability}</span>
            </div>

            <h1
              data-split
              className="mt-6 font-display text-5xl font-bold leading-[0.94] tracking-[-0.04em] text-[#0B1B3F] sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
            >
              {hero.name}
            </h1>

            <p
              data-reveal
              data-reveal-delay="0.15"
              className="mt-4 bg-gradient-to-r from-[#2563EB] to-[#0284C7] bg-clip-text font-display text-xl font-semibold tracking-tight text-transparent sm:text-2xl text-balance"
            >
              {hero.title}
            </p>

            <p
              data-reveal
              data-reveal-delay="0.22"
              className="mt-5 max-w-2xl text-balance text-base leading-relaxed text-[#334155] sm:text-lg"
            >
              {hero.summary}
            </p>

            <div data-reveal data-reveal-delay="0.3" className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={`/ingenieur/${lang}/#projets`}
                className="group inline-flex items-center gap-2 bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-[0_6px_18px_-6px_rgba(37,99,235,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
              >
                <span>{hero.ctaProjects}</span>
                <ArrowDownRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              <a
                href={asset("/media/documents/cv.pdf")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-semibold text-[#0B1B3F] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                <span>{hero.ctaCv}</span>
                <Download size={15} aria-hidden="true" />
              </a>

              <Link
                href={`/ingenieur/${lang}/#contact`}
                className="inline-flex items-center gap-2 border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-medium text-[#0B1B3F] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                <span>{hero.ctaContact}</span>
                <Mail size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div data-reveal data-reveal-delay="0.2" className="lg:col-span-5">
            <MediaFrame
              media={hero.portrait}
              ratio="4/5"
              color="iot"
              figCode="ID-PK"
              priority
              className="mx-auto w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[380px]"
            />
          </div>
        </div>

        {/* Instrument readout strip */}
        <div
          data-reveal
          data-reveal-delay="0.35"
          className="mt-12 grid grid-cols-2 gap-px border border-[#E2E8F0] bg-[#E2E8F0] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(30,64,175,0.15)] lg:mt-16 lg:grid-cols-4"
        >
          {hero.stats.map((stat, index) => (
            <div key={`${stat.value}-${stat.label}`} className="bg-white p-4 sm:p-5">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
                <span>CH-0{index + 1}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-[#0B1B3F] sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 font-mono text-[11px] leading-snug text-[#64748B]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
