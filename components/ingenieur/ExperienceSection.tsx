import type { EngDictionary } from "@/lib/eng-types";
import { SectionHead } from "./SectionHead";
import { MediaFrame } from "./MediaFrame";

interface ExperienceSectionProps {
  experience: EngDictionary["experience"];
  placeholderText: string;
}

function toCountTarget(value: string): string {
  return value.replace(/[\s,\u202f]/g, "");
}

/** Thousands separator used in the text ("1 153" or "1,153"), so the counter ends on the same string. */
function groupChar(value: string): string | undefined {
  const match = value.match(/^\d{1,3}([ ,\u202f])\d{3}$/);
  return match ? match[1] : undefined;
}

export function ExperienceSection({ experience, placeholderText }: ExperienceSectionProps) {
  return (
    <section id="experience" data-scene="2" className="relative bg-[#F4F7FC] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
            <SectionHead
              num="03"
              label={experience.label}
              title={experience.title}
              intro={experience.intro}
              className="mb-0"
            />
          </div>

          <div className="divide-y divide-[#E6EBF2] lg:col-span-8">
            {experience.items.map((item, idx) => (
              <article
                key={`${item.org}-${item.period}`}
                data-reveal
                data-reveal-delay={String(idx * 0.06)}
                className="py-10 first:pt-0 last:pb-0"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-[160px_1fr] sm:gap-8">
                  <div className="sm:pt-1">
                    <p className="font-serif text-2xl italic leading-tight text-[#2563EB]">{item.period}</p>
                    <span className="mt-2 inline-block rounded-full border border-[#E6EBF2] bg-white px-3 py-0.5 text-xs text-[#64748B]">
                      {item.place}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-eng text-2xl font-semibold tracking-[-0.03em] text-[#0A1633]">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-[15px] font-medium text-[#2563EB]">{item.org}</p>

                    {item.story ? (
                      <p className="mt-4 text-[17px] leading-relaxed text-[#334155]">{item.story}</p>
                    ) : null}

                    <ul className="mt-5 space-y-2.5 text-[16px] leading-relaxed text-[#475569]">
                      {item.points.map((point) => (
                        <li key={point} className="flex items-start gap-3">
                          <span
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {item.metrics && item.metrics.length > 0 ? (
                      <div className="mt-7 grid grid-cols-2 gap-4 rounded-2xl border border-[#E6EBF2] bg-white p-5 sm:grid-cols-3 lg:grid-cols-5">
                        {item.metrics.map((metric) => (
                          <div key={metric.label}>
                            <p className="font-eng text-2xl font-semibold tracking-[-0.03em] text-[#0A1633]">
                              <span
                                data-count={toCountTarget(metric.value)}
                                data-count-group={groupChar(metric.value)}
                              >
                                {metric.value}
                              </span>
                            </p>
                            <p className="mt-1 text-xs leading-snug text-[#64748B]">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {item.media ? (
                      <div className="mt-7 max-w-xl">
                        <MediaFrame
                          media={item.media}
                          ratio="16/10"
                          placeholderText={placeholderText}
                        />
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
