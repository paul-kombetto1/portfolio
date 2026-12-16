import type { EngDictionary } from "@/lib/eng-types";
import { SectionHead } from "./SectionHead";
import { MediaFrame } from "./MediaFrame";

interface AwardsSectionProps {
  awards: EngDictionary["awards"];
  placeholderText: string;
}

function splitEvent(raw: string): { name: string; detail: string | null } {
  const colonIdx = raw.indexOf(" : ");
  if (colonIdx !== -1) {
    return { name: raw.slice(0, colonIdx), detail: raw.slice(colonIdx + 3) };
  }
  const commaIdx = raw.lastIndexOf(", ");
  if (commaIdx !== -1) {
    return { name: raw.slice(0, commaIdx), detail: raw.slice(commaIdx + 2) };
  }
  return { name: raw, detail: null };
}

export function AwardsSection({ awards, placeholderText }: AwardsSectionProps) {
  return (
    <section id="distinctions" data-scene="2" className="relative bg-[#F4F7FC] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <SectionHead num="05" label={awards.label} title={awards.title} />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {awards.items.map((award, idx) => (
            <article
              key={`${award.title}-${award.year}`}
              data-reveal
              data-reveal-delay={String(idx * 0.08)}
              className="flex flex-col justify-between rounded-3xl border border-[#E6EBF2] bg-white p-6 shadow-[0_1px_2px_rgba(10,22,51,0.04)] transition-all duration-300 hover:border-[#D5DEEA] hover:shadow-[0_24px_48px_-24px_rgba(30,58,138,0.25)]"
            >
              <div>
                <MediaFrame
                  media={award.media}
                  ratio="4/3"
                  placeholderText={placeholderText}
                  showCaption={Boolean(award.media.credit)}
                />

                <p className="mt-6 font-serif text-4xl italic leading-none text-[#2563EB] sm:text-5xl">
                  {award.rank}
                </p>

                <h3 className="mt-3 font-eng text-xl font-semibold tracking-[-0.025em] text-[#0A1633] text-balance">
                  {award.title}
                </h3>

                <div className="mt-2 flex items-center justify-between gap-2 text-sm text-[#64748B]">
                  <span>{award.org}</span>
                  <span className="font-mono text-xs shrink-0">{award.year}</span>
                </div>
              </div>

              {award.note ? (
                <p className="mt-4 border-t border-[#E6EBF2] pt-3.5 text-sm text-[#475569]">
                  {award.note}
                </p>
              ) : null}
            </article>
          ))}
        </div>

        {awards.events.length > 0 ? (
          <div data-reveal data-reveal-delay="0.12" className="mt-16">
            <h3 className="mb-4 font-eng text-xl font-semibold tracking-[-0.025em] text-[#0A1633]">
              {awards.eventsTitle}
            </h3>

            <ul className="divide-y divide-[#E6EBF2] border-y border-[#E6EBF2]">
              {awards.events.map((event) => {
                const { name, detail } = splitEvent(event);
                return (
                  <li
                    key={event}
                    className="flex flex-col gap-1 px-2 py-4 transition-colors hover:bg-white sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <span className="text-[15px] font-medium text-[#0A1633]">{name}</span>
                    {detail ? (
                      <span className="shrink-0 text-sm text-[#64748B]">{detail}</span>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
