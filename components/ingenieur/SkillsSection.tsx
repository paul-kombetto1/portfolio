import { BrainCircuit, Code2, Cpu, LayoutGrid, Sparkles, Users, Workflow } from "lucide-react";
import type { EngDictionary } from "@/lib/eng-types";
import { SectionHead } from "./SectionHead";

interface SkillsSectionProps {
  skills: EngDictionary["skills"];
}

const SKILL_ICONS = [Code2, Cpu, BrainCircuit, LayoutGrid, Workflow, Users];

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section id="competences" data-scene="1" className="relative bg-[#E9EFF8] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <SectionHead num="02" label={skills.label} title={skills.title} />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {skills.groups.map((group, idx) => {
            const Icon = SKILL_ICONS[idx] ?? Sparkles;
            const isFirst = idx === 0;
            return (
              <div
                key={group.title}
                data-reveal
                data-reveal-delay={String((idx % 2) * 0.08)}
                className={`flex flex-col justify-between rounded-3xl border border-[#E6EBF2] p-8 shadow-[0_1px_2px_rgba(10,22,51,0.04)] transition-all duration-300 hover:border-[#D5DEEA] hover:shadow-[0_24px_48px_-24px_rgba(30,58,138,0.25)] ${isFirst
                    ? "bg-gradient-to-br from-[#F5F8FF] via-white to-[#EEF4FF]/70"
                    : "bg-white"
                  }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#2563EB]">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-[#94A3B8]">
                      {String(group.items.length).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 font-eng text-2xl font-semibold tracking-[-0.03em] text-[#0A1633]">
                    {group.title}
                  </h3>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-[#F1F5F9] px-3 py-1 font-sans text-[13px] text-[#475569]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
