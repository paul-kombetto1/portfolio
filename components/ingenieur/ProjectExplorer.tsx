import type { Lang } from "@/lib/types";
import type { EngDictionary } from "@/lib/eng-types";
import { SectionHead } from "./SectionHead";
import { ProjectCard } from "./ProjectCard";
import { ProjectNav } from "./ProjectNav";
import { Emph } from "./Emph";

interface ProjectExplorerProps {
  lang: Lang;
  projects: EngDictionary["projects"];
}

function bentoGridClass(count: number): string {
  if (count === 5) return "grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-6 lg:gap-x-8 lg:gap-y-14";
  if (count === 3) return "grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-8";
  if (count === 4 || count === 2) return "grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:gap-x-8 lg:gap-y-14";
  return "grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14";
}

export function ProjectExplorer({ lang, projects }: ProjectExplorerProps) {
  const countUnit = projects.countLabel ?? projects.label.toLowerCase();
  const navGroups = projects.groups.map((group) => ({
    family: group.family,
    title: group.title,
    count: projects.items.filter((item) => item.family === group.family).length,
  }));

  return (
    <section id="projets" data-scene="2" className="relative bg-[#F4F7FC] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <SectionHead
          num="01"
          label={projects.label}
          title={projects.title}
          intro={projects.intro}
          aside={
            <div className="inline-flex flex-col lg:items-end">
              <span className="font-eng text-5xl font-semibold leading-none tracking-[-0.04em] text-[#0A1633] sm:text-6xl">
                {projects.items.length}
              </span>
              <span className="mt-1.5 text-sm text-[#64748B]">{countUnit}</span>
            </div>
          }
        />

        <ProjectNav label={projects.title} groups={navGroups} />

        <div>
          {projects.groups.map((group, idx) => {
            const groupItems = projects.items.filter((item) => item.family === group.family);
            const isFive = groupItems.length === 5;

            return (
              <div
                key={group.family}
                id={`projets-${group.family}`}
                className={idx === 0 ? "scroll-mt-36" : "mt-24 scroll-mt-36 lg:mt-32"}
              >
                <div
                  data-reveal
                  className="mb-10 flex flex-col gap-4 border-b border-[#E6EBF2] pb-6 lg:flex-row lg:items-end lg:justify-between"
                >
                  <div className="flex items-baseline gap-5 sm:gap-7">
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-serif text-6xl italic leading-none text-[#2563EB]/90 lg:text-7xl"
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-eng text-3xl font-semibold tracking-[-0.035em] text-[#0A1633] lg:text-4xl">
                        <Emph text={group.title} />
                      </h3>
                      <p className="mt-2 max-w-2xl text-[16px] leading-relaxed text-[#475569]">
                        {group.intro}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 text-sm text-[#64748B]">
                    {groupItems.length} {lang === "fr" ? "projets" : "projects"}
                  </span>
                </div>

                <div className={bentoGridClass(groupItems.length)}>
                  {groupItems.map((project, projectIdx) => {
                    const isLarge = isFive && projectIdx < 2;
                    return (
                      <div
                        key={project.slug}
                        className={isFive ? (projectIdx < 2 ? "lg:col-span-3" : projectIdx === 4 ? "md:col-span-2 lg:col-span-2" : "lg:col-span-2") : undefined}
                      >
                        <ProjectCard
                          lang={lang}
                          project={project}
                          familyLabel={projects.familyLabels[project.family]}
                          openLabel={projects.openLabel}
                          placeholderText={projects.sheet.placeholder}
                          illustrationText={projects.sheet.illustrationText}
                          large={isLarge}
                        />
                      </div>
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
