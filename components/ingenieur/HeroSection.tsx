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
              className="inline-flex flex-wrap items-center gap-2.5 border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-500"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-signal animate-pulse-dot" aria-hidden="true" />
              <span className="text-signal">{hero.eyebrow}</span>
              <span className="text-ink-300" aria-hidden="true">
                //
              </span>
              <span className="text-ink-600">{hero.availability}</span>
            </div>

            <h1
              data-split
              className="mt-6 font-display text-5xl font-bold leading-[0.94] tracking-[-0.04em] text-ink-900 sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
            >
              {hero.name}
            </h1>

            <p
              data-reveal
              data-reveal-delay="0.15"
              className="mt-4 font-display text-xl font-semibold tracking-tight text-gradient sm:text-2xl text-balance"
            >
              {hero.title}
            </p>

            <p
              data-reveal
              data-reveal-delay="0.22"
              className="mt-5 max-w-2xl text-balance text-base leading-relaxed text-ink-600 sm:text-lg"
            >
              {hero.summary}
            </p>

            <div data-reveal data-reveal-delay="0.3" className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={`/ingenieur/${lang}/#projets`}
                className="group inline-flex items-center gap-2 bg-signal px-5 py-3 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5"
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
                className="inline-flex items-center gap-2 border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-ink-900 backdrop-blur transition-colors hover:border-signal/60 hover:text-signal"
              >
                <span>{hero.ctaCv}</span>
                <Download size={15} aria-hidden="true" />
              </a>

              <Link
                href={`/ingenieur/${lang}/#contact`}
                className="inline-flex items-center gap-2 border border-white/10 px-5 py-3 text-sm font-medium text-ink-600 transition-colors hover:border-white/30 hover:text-ink-900"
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
          className="mt-12 grid grid-cols-2 gap-px border border-white/10 bg-white/10 lg:mt-16 lg:grid-cols-4"
        >
          {hero.stats.map((stat, index) => (
            <div key={`${stat.value}-${stat.label}`} className="bg-paper/90 p-4 backdrop-blur-md sm:p-5">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-ink-300">
                <span>CH-0{index + 1}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-signal/70" aria-hidden="true" />
              </div>
              <p className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-ink-900 sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 font-mono text-[11px] leading-snug text-ink-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
