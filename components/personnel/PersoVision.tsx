import type { PersoDictionary } from "@/lib/personnel-types";
import { SectionHead } from "./Accent";

export function PersoVision({ vision }: { vision: PersoDictionary["vision"] }) {
  return (
    <section id="vision" className="pp-section pp-paper">
      <div className="pp-wrap">
        <SectionHead eyebrow={vision.eyebrow} title={vision.title} intro={vision.text} />
        <ol className="relative mt-16 grid gap-10 lg:grid-cols-4 lg:gap-8">
          <span className="pp-steps-line left-[1.6rem] top-4 h-[calc(100%-2rem)] w-[2px] !bg-[repeating-linear-gradient(180deg,#2554E8_0_8px,transparent_8px_14px)] lg:hidden" aria-hidden="true" />
          <span className="pp-steps-line left-[1.625rem] right-[calc(25%-1rem)] top-[1.6rem] hidden h-[2px] lg:block" aria-hidden="true" />
          {vision.steps.map((s, i) => (
            <li key={s.label} className="pp-step relative flex gap-5 lg:flex-col" data-reveal data-reveal-delay={String(i * 0.1)}>
              <span className="pp-step-num shrink-0">{i + 1}</span>
              <div className="pt-2 lg:pt-0">
                <h3 className="pp-h3">{s.label}</h3>
                <p className="mt-2 leading-relaxed">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
