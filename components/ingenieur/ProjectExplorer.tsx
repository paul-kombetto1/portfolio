import type { Lang } from "@/lib/types";
import type { EngDictionary } from "@/lib/eng-types";
import { projectRef } from "@/lib/eng-content";
import { SectionHead } from "./SectionHead";
import { ProjectCard } from "./ProjectCard";
import { FAMILY_STYLES } from "./family-theme";

interface ProjectExplorerProps {
  lang: Lang;
  projects: EngDictionary["projects"];
}

export function ProjectExplorer({ lang, projects }: ProjectExplorerProps) {
  return (
    <section id="projets" data-scene="2" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-content px-4 sm:px-8 lg:px-12">
        <SectionHead num="01" label={projects.label} title={projects.title} intro={projects.intro} />

        <nav
          aria-label={projects.title}
          className="mb-12 flex flex-wrap items-center gap-2.5 border-b border-[#E2E8F0] pb-6"
        >
          {projects.groups.map((group, idx) => {
            const style = FAMILY_STYLES[group.family];
            const count = projects.items.filter((p) => p.family === group.family).length;
            const letter = String.fromCharCode(65 + idx);
            return (
              <a
                key={group.family}
                href={`#projets-${group.family}`}
                className={`inline-flex max-w-full items-center gap-2 border border-[#E2E8F0] bg-white px-3.5 py-2 font-mono text-xs text-[#0B1B3F] transition-colors hover:bg-[#F5F8FF] ${style.hoverBorder}`}
              >
                <span className={`h-2 w-2 shrink-0 rounded-full ${style.dot}`} aria-hidden="true" />
                <span className={`font-semibold ${style.text}`}>{letter}</span>
                <span className="font-medium">{group.title}</span>
                <span className="text-[11px] text-[#64748B]">({count})</span>
              </a>
            );
          })}
        </nav>

        <div>
          {projects.groups.map((group, idx) => {
            const style = FAMILY_STYLES[group.family];
            const groupItems = projects.items.filter((item) => item.family === group.family);
            const letter = String.fromCharCode(65 + idx);

            return (
              <div
                key={group.family}
                id={`projets-${group.family}`}
                className={idx === 0 ? "scroll-mt-28" : "mt-16 scroll-mt-28"}
              >
                <div data-reveal className={`mb-8 border-b-2 pb-5 ${style.border}`}>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex items-start gap-4">
                      <span
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center border font-display text-xl font-bold sm:h-12 sm:w-12 sm:text-2xl ${style.badge}`}
                      >
                        {letter}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-[#0B1B3F] sm:text-3xl">
                          {group.title}
                        </h3>
                        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">
                          {group.intro}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 font-mono text-xs uppercase tracking-[0.14em] text-[#64748B]">
                      <span className={`font-semibold ${style.text}`}>
                        {String(groupItems.length).padStart(2, "0")}
                      </span>{" "}
                      <span>/ {projects.familyLabels[group.family]}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {groupItems.map((project) => {
                    const refCode = projectRef(project, projects.items);
                    return (
                      <ProjectCard
                        key={project.slug}
                        lang={lang}
                        project={project}
                        refCode={refCode}
                        familyLabel={projects.familyLabels[project.family]}
                        openLabel={projects.openLabel}
                        placeholderText={projects.sheet.placeholder}
                        illustrationText={projects.sheet.illustrationText}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
