import type { EngDictionary } from "@/lib/eng-types";
import { SectionHead } from "./SectionHead";
import { MediaFrame } from "./MediaFrame";
import { CornerBrackets } from "./CornerBrackets";

interface AwardsSectionProps {
  awards: EngDictionary["awards"];
  placeholderText: string;
}

export function AwardsSection({ awards, placeholderText }: AwardsSectionProps) {
  return (
    <section id="distinctions" data-scene="2" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-content px-4 sm:px-8 lg:px-12">
        <SectionHead num="05" label={awards.label} title={awards.title} />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {awards.items.map((award, idx) => (
            <article
              key={`${award.title}-${award.year}`}
              data-reveal
              data-reveal-delay={String(idx * 0.08)}
              className="glass relative flex flex-col justify-between p-5 sm:p-6"
            >
              <CornerBrackets tone="dev" size="sm" />

              <div>
                <MediaFrame
                  media={award.media}
                  ratio="4/3"
                  color="dev"
                  placeholderText={placeholderText}
                  figCode={`AWD-0${idx + 1}`}
                />

                <div className="mt-5 flex items-baseline justify-between gap-2">
                  <p className="font-display text-3xl font-extrabold tracking-[-0.03em] text-gold-400 sm:text-4xl">
                    {award.rank}
                  </p>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-400">
                    {award.year}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-lg font-bold tracking-[-0.02em] text-ink-900 sm:text-xl text-balance">
                  {award.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-ink-400">{award.org}</p>
              </div>

              {award.note ? (
                <p className="mt-4 border-t border-white/[0.08] pt-3 text-sm text-ink-600">{award.note}</p>
              ) : null}
            </article>
          ))}
        </div>

        {awards.events.length > 0 ? (
          <div data-reveal data-reveal-delay="0.15" className="glass relative mt-8 p-6 sm:p-8">
            <CornerBrackets tone="neutral" size="sm" />

            <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-400">
              <span>{awards.eventsTitle}</span>
              <span className="text-signal">LOG // {String(awards.events.length).padStart(2, "0")}</span>
            </div>

            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {awards.events.map((event, idx) => (
                <li
                  key={event}
                  className="flex items-start gap-3 border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-sm text-ink-700"
                >
                  <span className="font-mono text-[11px] text-signal">EVT-0{idx + 1}</span>
                  <span>{event}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
