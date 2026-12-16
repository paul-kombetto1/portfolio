import type { EngDictionary } from "@/lib/eng-types";
import { SectionHead } from "./SectionHead";
import { MediaFrame } from "./MediaFrame";
import { CornerBrackets } from "./CornerBrackets";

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
    <section id="experience" data-scene="2" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-content px-4 sm:px-8 lg:px-12">
        <SectionHead num="03" label={experience.label} title={experience.title} />

        <div className="relative space-y-8 border-l border-white/15 pl-6 sm:pl-10">
          {experience.items.map((item, idx) => {
            const isLead = idx === 0;
            return (
              <article
                key={`${item.org}-${item.period}`}
                data-reveal
                data-reveal-delay={String(idx * 0.08)}
                className={`glass relative ${isLead ? "border-signal/35 p-6 sm:p-8" : "p-5 sm:p-6"}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-paper sm:-left-[47px] ${
                    isLead ? "bg-signal animate-pulse-dot" : "bg-ink-400"
                  }`}
                />

                {isLead ? <CornerBrackets tone="iot" size="md" /> : <CornerBrackets tone="neutral" size="sm" />}

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                  <div className={item.media ? "lg:col-span-7" : "lg:col-span-12"}>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
                      <span className={isLead ? "text-signal" : "text-ink-400"}>{item.period}</span>
                      <span className="border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-ink-500">
                        {item.place}
                      </span>
                    </div>

                    <h3
                      className={`mt-3 font-display font-bold tracking-[-0.025em] text-ink-900 ${
                        isLead ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                      }`}
                    >
                      {item.role}
                    </h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-[0.1em] text-ink-400">{item.org}</p>

                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-600 sm:text-base">
                      {item.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {item.metrics && item.metrics.length > 0 ? (
                      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
                        {item.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="border border-signal/25 bg-signal/[0.05] p-3"
                          >
                            <p className="font-display text-2xl font-bold tracking-tight text-signal sm:text-3xl">
                              <span data-count={toCountTarget(metric.value)} data-count-group={groupChar(metric.value)}>
                                {metric.value}
                              </span>
                            </p>
                            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-500">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  {item.media ? (
                    <div className="lg:col-span-5">
                      <MediaFrame
                        media={item.media}
                        ratio="16/10"
                        color={isLead ? "iot" : "neutral"}
                        placeholderText={placeholderText}
                        figCode={`EXP-0${idx + 1}`}
                      />
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
