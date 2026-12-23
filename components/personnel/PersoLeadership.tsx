import type { PersoDictionary } from "@/lib/personnel-types";
import { asset } from "@/lib/asset";
import { SectionHead } from "./Accent";
import { TimelineLine } from "./TimelineLine";

export function PersoLeadership({ leadership }: { leadership: PersoDictionary["leadership"] }) {
  return (
    <section id="leadership" className="pp-section">
      <div className="pp-wrap">
        <SectionHead eyebrow={leadership.eyebrow} title={leadership.title} intro={leadership.intro} />
        <TimelineLine className="mt-16">
          <ol className="space-y-6 md:space-y-8">
            {leadership.items.map((r, i) => (
              <li key={r.org} className="relative pl-8 md:grid md:grid-cols-[9rem_1fr] md:gap-10 md:pl-0">
                <span className={`pp-tl-dot${i === 0 ? " is-now" : ""}`} aria-hidden="true" />
                <p className="pp-mono pb-2 pt-1 text-[0.8rem] font-semibold tracking-wide text-[var(--pp-deep)] md:pb-0 md:pt-[1.45rem] md:text-right md:pr-2">
                  {r.years}
                </p>
                <article className="pp-card p-6 md:ml-4 md:p-8" data-reveal>
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.85rem] font-bold uppercase tracking-[0.06em] text-[var(--pp-blue)]">{r.org}</p>
                      <h3 className="pp-h3 mt-2">{r.role}</h3>
                      <p className="mt-4 leading-relaxed">{r.story}</p>
                    </div>
                    {(r.highlight || r.photo) && (
                      <div className="flex shrink-0 items-center gap-5 sm:w-44 sm:flex-col sm:items-end sm:text-right">
                        {r.photo && (
                          <div className="pp-photo aspect-square w-24 !rounded-2xl sm:w-full">
                            <img src={asset(r.photo.src)} alt={r.photo.alt} loading="lazy" decoding="async" />
                          </div>
                        )}
                        {r.highlight && (
                          <div>
                            <span className="pp-num block text-[2.4rem] text-[var(--pp-blue)]">{r.highlight.value}</span>
                            <span className="mt-2 block text-[0.85rem] leading-snug">{r.highlight.label}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </TimelineLine>
        <aside className="pp-card mt-12 flex flex-col gap-4 p-6 md:ml-[11.5rem] md:flex-row md:items-center md:gap-8 md:p-8" data-reveal>
          <h3 className="pp-h3 shrink-0">{leadership.mentorsTitle}</h3>
          <ul className="flex flex-col gap-3 md:flex-1">
            {leadership.mentors.map((m) => (
              <li key={m} className="flex gap-3 leading-relaxed">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#2554E8]" aria-hidden="true" />
                {m}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
