import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Lang, ProjectCard, WorkContent } from "@/lib/types";
import { asset } from "@/lib/asset";
import { withLang } from "@/lib/navigation";
import { SectionLabel } from "@/components/home2/SectionLabel";

/** Process diagram drawn from real project steps (used when there is no photo). */
function FlowVisual({ steps, index }: { steps: string[]; index: string }) {
  return (
    <div className="relative flex h-full flex-col justify-center overflow-hidden px-6 pb-6 pt-14 sm:px-8">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-10 select-none font-display text-[9rem] font-extrabold leading-none text-white/[0.035]"
      >
        {index}
      </span>
      <ol className="relative flex flex-col gap-2.5">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-3">
            <span className="relative grid h-7 w-7 shrink-0 place-items-center rounded-full border border-signal/40 bg-signal/10 font-mono text-[10px] text-signal">
              {i + 1}
              {i < steps.length - 1 && (
                <span className="absolute left-1/2 top-full h-2.5 w-px -translate-x-1/2 bg-gradient-to-b from-signal/50 to-blue-500/30" />
              )}
            </span>
            <span
              className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-600 transition-colors duration-500 group-hover:border-signal/30 group-hover:text-ink-800"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {s}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Card({ item, lang, i }: { item: ProjectCard; lang: Lang; i: number }) {
  return (
    <Link
      href={withLang(lang, item.href)}
      data-reveal
      data-reveal-delay={String((i % 2) * 0.1)}
      className="glass group relative flex flex-col overflow-hidden rounded-3xl transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-white/20"
    >
      <div className={`relative ${item.media?.src ? "aspect-[16/10]" : "sm:aspect-[16/10]"} overflow-hidden border-b border-white/[0.07] bg-gradient-to-br from-white/[0.03] to-transparent`}>
        {item.media?.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={asset(item.media.src)}
            alt={item.media.alt}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <FlowVisual steps={item.flow ?? []} index={item.index} />
        )}
        <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-600 backdrop-blur">
          {item.tag}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-400">
          <span className="text-signal">{item.index}</span>
          <span>·</span>
          <span>{item.year}</span>
          <span>·</span>
          <span>{item.status}</span>
        </p>
        <h3 className="mt-3 flex items-start justify-between gap-4 font-display text-2xl font-bold tracking-tight text-ink-900">
          {item.title}
          <ArrowUpRight
            size={22}
            className="mt-1 shrink-0 text-ink-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
          />
        </h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-500">{item.description}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {item.stack.map((s) => (
            <li key={s} className="rounded-md border border-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-500">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}

export function WorkV2({ work, lang }: { work: WorkContent; lang: Lang }) {
  return (
    <section id="work" data-scene="2" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
        <SectionLabel index="02" label={work.label} />
        <h2 className="mt-10 font-display text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-ink-900 sm:text-6xl lg:text-7xl">
          <span data-split className="block">
            {work.title}
          </span>
          <span data-split data-reveal-delay="0.1" className="block text-gradient">
            {work.titleAccent}
          </span>
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {work.items.map((item, i) => (
            <Card key={item.index} item={item} lang={lang} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
