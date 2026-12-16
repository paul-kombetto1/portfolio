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
              className="relative flex flex-col justify-between border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(30,64,175,0.15)] sm:p-6"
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
                  <p className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[#4F46E5] sm:text-4xl">
                    {award.rank}
                  </p>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#64748B]">
                    {award.year}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-lg font-bold tracking-[-0.02em] text-[#0B1B3F] sm:text-xl text-balance">
                  {award.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#64748B]">{award.org}</p>
              </div>

              {award.note ? (
                <p className="mt-4 border-t border-[#E2E8F0] pt-3 text-sm text-[#334155]">{award.note}</p>
              ) : null}
            </article>
          ))}
        </div>

        {awards.events.length > 0 ? (
          <div
            data-reveal
            data-reveal-delay="0.15"
            className="relative mt-8 border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(30,64,175,0.15)] sm:p-8"
          >
            <CornerBrackets tone="neutral" size="sm" />

            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#64748B]">
              <span>{awards.eventsTitle}</span>
              <span className="font-medium text-[#2563EB]">
                LOG // {String(awards.events.length).padStart(2, "0")}
              </span>
            </div>

            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {awards.events.map((event, idx) => (
                <li
                  key={event}
                  className="flex items-start gap-3 border border-[#E2E8F0] bg-[#F5F8FF] px-4 py-3 text-sm text-[#334155]"
                >
                  <span className="font-mono text-[11px] font-medium text-[#2563EB]">EVT-0{idx + 1}</span>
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
