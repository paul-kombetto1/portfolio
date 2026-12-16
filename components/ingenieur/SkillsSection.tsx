import type { EngDictionary } from "@/lib/eng-types";
import { SectionHead } from "./SectionHead";
import { CornerBrackets } from "./CornerBrackets";

interface SkillsSectionProps {
  skills: EngDictionary["skills"];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section id="competences" data-scene="1" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-content px-4 sm:px-8 lg:px-12">
        <SectionHead num="02" label={skills.label} title={skills.title} />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.groups.map((group, idx) => (
            <div
              key={group.title}
              data-reveal
              data-reveal-delay={String((idx % 3) * 0.08)}
              className="glass relative flex flex-col justify-between p-6"
            >
              <CornerBrackets tone="neutral" size="sm" />

              <div>
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-400">
                  <span className="text-signal">MOD-0{idx + 1}</span>
                  <span>{String(group.items.length).padStart(2, "0")} SPEC</span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold tracking-[-0.02em] text-ink-900 sm:text-xl">
                  {group.title}
                </h3>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-ink-700 sm:text-[13px]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
