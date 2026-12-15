import Link from "next/link";
import { ArrowUpRight, Mic } from "lucide-react";
import type { HighlightContent, Lang } from "@/lib/types";
import { asset } from "@/lib/asset";
import { withLang } from "@/lib/navigation";
import { SectionLabel } from "@/components/home2/SectionLabel";

export function EngagementV2({ highlight, lang }: { highlight: HighlightContent; lang: Lang }) {
  const [main, second] = highlight.images;
  return (
    <section id="engagement" data-scene="3" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
        <SectionLabel index="03" label={highlight.label} />

        <article
          data-reveal
          className="glass relative mt-12 grid overflow-hidden rounded-[2rem] lg:grid-cols-[1.05fr,0.95fr]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 left-4 select-none font-display text-[11rem] font-extrabold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.06)] sm:text-[15rem]"
          >
            2025
          </span>

          <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:p-14">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1.5 text-xs font-semibold text-gold-400">
              <Mic size={14} />
              {highlight.badge}
            </span>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-400">{highlight.meta}</p>
            <h3 className="mt-3 text-balance font-display text-3xl font-bold leading-[1.05] tracking-tight text-ink-900 sm:text-5xl">
              {highlight.title}
            </h3>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-500 sm:text-base">{highlight.text}</p>
            <Link
              href={withLang(lang, highlight.href)}
              className="group mt-8 inline-flex w-fit items-center gap-2 border-b border-white/30 pb-1 text-sm font-semibold text-ink-900 transition-colors hover:border-gold-400 hover:text-gold-400"
            >
              {highlight.cta}
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* two prints, slightly rotated */}
          <div className="relative min-h-[420px] sm:min-h-[520px]">
            {second?.src && (
              <figure className="absolute right-[6%] top-[8%] w-[58%] rotate-[5deg] rounded-xl bg-white p-2 pb-8 shadow-2xl shadow-black/60 transition-transform duration-700 hover:rotate-[2deg] sm:p-3 sm:pb-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(second.src)} alt={second.alt} loading="eager" decoding="async" className="aspect-square w-full rounded-md object-cover" />
                <figcaption className="absolute inset-x-0 bottom-2 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 sm:bottom-3">
                  {second.caption}
                </figcaption>
              </figure>
            )}
            {main?.src && (
              <figure className="absolute bottom-[8%] left-[6%] w-[64%] -rotate-[4deg] rounded-xl bg-white p-2 pb-8 shadow-2xl shadow-black/60 transition-transform duration-700 hover:-rotate-[1deg] sm:p-3 sm:pb-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(main.src)} alt={main.alt} loading="eager" decoding="async" className="aspect-square w-full rounded-md object-cover" />
                <figcaption className="absolute inset-x-0 bottom-2 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 sm:bottom-3">
                  {main.caption}
                </figcaption>
              </figure>
            )}
          </div>
        </article>

        <ul className={`mt-6 grid gap-6 ${highlight.others.length > 1 ? "md:grid-cols-2" : ""}`}>
          {highlight.others.map((o) => (
            <li key={o.title} data-reveal>
              <Link
                href={withLang(lang, o.href)}
                className="glass group flex h-full items-start justify-between gap-6 rounded-3xl p-6 transition-colors hover:border-white/20 sm:p-7"
              >
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-400">{o.meta}</span>
                  <span className="mt-2 block font-display text-xl font-bold text-ink-900">{o.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-ink-500">{o.text}</span>
                </span>
                <ArrowUpRight size={20} className="shrink-0 text-ink-400 transition-colors group-hover:text-gold-400" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
