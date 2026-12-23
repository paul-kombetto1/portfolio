import type { PersoDictionary } from "@/lib/personnel-types";
import { asset } from "@/lib/asset";
import { SectionHead } from "./Accent";

export function PersoAwards({ awards }: { awards: PersoDictionary["awards"] }) {
  return (
    <section id="awards" className="pp-section pp-paper">
      <div className="pp-wrap">
        <SectionHead eyebrow={awards.eyebrow} title={awards.title} intro={awards.intro} />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {awards.items.map((a, i) => (
            <li key={a.title} className="pp-card flex flex-col overflow-hidden" data-reveal data-reveal-delay={String((i % 3) * 0.08)}>
              {a.photo ? (
                <div className="aspect-[4/3] overflow-hidden bg-[var(--pp-paper)]">
                  <img src={asset(a.photo.src)} alt={a.photo.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                </div>
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center bg-[var(--pp-paper)]" aria-hidden="true">
                  <span className="pp-award-year">{a.year}</span>
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#E8B04B]" aria-hidden="true" />
                  <span className="pp-mono text-[0.8rem] font-semibold text-[var(--pp-deep)]">{a.year}</span>
                </div>
                <h3 className="pp-h3 mt-3 !text-[1.2rem]">{a.title}</h3>
                <p className="mt-2 text-[0.9rem] font-semibold text-[var(--pp-blue)]">{a.org}</p>
                {a.note && <p className="mt-3 text-[0.92rem] leading-relaxed">{a.note}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
