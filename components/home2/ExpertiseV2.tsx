import type { ExpertiseContent } from "@/lib/types";
import { SectionLabel } from "@/components/home2/SectionLabel";

export function ExpertiseV2({ expertise }: { expertise: ExpertiseContent }) {
  return (
    <section id="expertise" data-scene="0" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
        <SectionLabel index="04" label={expertise.label} />
        <h2 className="mt-10 font-display text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-ink-900 sm:text-6xl lg:text-7xl">
          <span data-split className="block">
            {expertise.title}
          </span>
          <span data-split data-reveal-delay="0.1" className="block text-gradient">
            {expertise.titleAccent}
          </span>
        </h2>

        <ol className="mt-14 border-t border-white/[0.08]">
          {expertise.items.map((it, i) => (
            <li
              key={it.title}
              data-reveal
              className="group relative grid gap-3 border-b border-white/[0.08] py-7 transition-colors duration-500 sm:grid-cols-[4rem,1fr] lg:grid-cols-[4rem,1.1fr,1.3fr,auto] lg:items-center lg:gap-8 lg:py-9"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 origin-left scale-x-0 bg-gradient-to-r from-signal/[0.07] to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100"
              />
              <span className="font-mono text-sm text-signal">0{i + 1}</span>
              <h3 className="font-display text-2xl font-bold tracking-tight text-ink-900 transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">
                {it.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-ink-500 sm:col-start-2 lg:col-start-auto">{it.text}</p>
              <ul className="flex flex-wrap gap-1.5 sm:col-start-2 lg:col-start-auto lg:justify-end">
                {it.tags.map((t) => (
                  <li key={t} className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-500">
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
