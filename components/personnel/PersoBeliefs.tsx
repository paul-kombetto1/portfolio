import type { PersoDictionary } from "@/lib/personnel-types";
import { SectionHead } from "./Accent";

export function PersoBeliefs({ beliefs }: { beliefs: PersoDictionary["beliefs"] }) {
  return (
    <section id="beliefs" className="pp-section pp-paper">
      <div className="pp-wrap">
        <SectionHead eyebrow={beliefs.eyebrow} title={beliefs.title} />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {beliefs.items.map((b, i) => (
            <figure key={b.title} className="pp-belief !bg-white" data-reveal data-reveal-delay={String((i % 2) * 0.1)}>
              <span className="pp-quote-mark !text-[4.5rem]" aria-hidden="true">
                “
              </span>
              <blockquote className="pp-h3 mt-4 !text-[clamp(1.35rem,2.2vw,1.75rem)]">{b.title}</blockquote>
              <figcaption className="mt-4 leading-relaxed">{b.text}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
