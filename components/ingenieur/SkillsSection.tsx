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
              className="relative flex flex-col justify-start border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(30,64,175,0.15)]"
            >
              <CornerBrackets tone="neutral" size="sm" />

              <div>
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
                  <span className="font-medium text-[#2563EB]">MOD-0{idx + 1}</span>
                  <span>{String(group.items.length).padStart(2, "0")} SPEC</span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold tracking-[-0.02em] text-[#0B1B3F] sm:text-xl">
                  {group.title}
                </h3>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border border-[#E2E8F0] bg-[#F5F8FF] px-2.5 py-1 text-xs font-medium text-[#334155] sm:text-[13px]"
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
