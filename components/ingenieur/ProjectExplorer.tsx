"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Lang } from "@/lib/types";
import type { EngDictionary, ProjectFamily } from "@/lib/eng-types";
import { projectRef } from "@/lib/eng-content";
import { SectionHead } from "./SectionHead";
import { ProjectCard } from "./ProjectCard";
import { FAMILY_STYLES } from "./family-theme";

type FilterKey = "all" | ProjectFamily;

interface ProjectExplorerProps {
  lang: Lang;
  projects: EngDictionary["projects"];
}

export function ProjectExplorer({ lang, projects }: ProjectExplorerProps) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const reducedMotion = useReducedMotion();

  const counts: Record<FilterKey, number> = {
    all: projects.items.length,
    ai: projects.items.filter((p) => p.family === "ai").length,
    iot: projects.items.filter((p) => p.family === "iot").length,
    dev: projects.items.filter((p) => p.family === "dev").length,
    auto: projects.items.filter((p) => p.family === "auto").length,
  };

  const tabs: { key: FilterKey; label: string; dotClass: string }[] = [
    { key: "all", label: projects.filters.all, dotClass: "bg-[#0B1B3F]" },
    { key: "ai", label: projects.filters.ai, dotClass: FAMILY_STYLES.ai.dot },
    { key: "iot", label: projects.filters.iot, dotClass: FAMILY_STYLES.iot.dot },
    { key: "dev", label: projects.filters.dev, dotClass: FAMILY_STYLES.dev.dot },
    { key: "auto", label: projects.filters.auto, dotClass: FAMILY_STYLES.auto.dot },
  ];

  const visibleItems =
    filter === "all" ? projects.items : projects.items.filter((item) => item.family === filter);

  return (
    <section id="projets" data-scene="2" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-content px-4 sm:px-8 lg:px-12">
        <SectionHead num="01" label={projects.label} title={projects.title} intro={projects.intro} />

        <div
          role="tablist"
          aria-label={projects.title}
          className="mb-8 flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-5"
        >
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                id={`tab-${tab.key}`}
                aria-selected={active}
                aria-controls="projects-tabpanel"
                onClick={() => setFilter(tab.key)}
                className={`relative isolate inline-flex max-w-full items-center gap-2 border px-3 py-1.5 font-mono text-xs transition-colors sm:px-3.5 sm:py-2 ${
                  active
                    ? "border-[#2563EB] font-semibold text-[#1D4ED8]"
                    : "border-[#E2E8F0] bg-white text-[#64748B] hover:border-[#CBD5E1] hover:text-[#0B1B3F]"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId={reducedMotion ? undefined : "eng-filter-active"}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 bg-[#DBEAFE]"
                    aria-hidden="true"
                  />
                ) : null}
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${tab.dotClass}`} aria-hidden="true" />
                <span>{tab.label}</span>
                <span className={`text-[11px] ${active ? "text-[#1D4ED8]" : "text-[#64748B]"}`}>
                  ({counts[tab.key]})
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="projects-tabpanel"
          role="tabpanel"
          aria-labelledby={`tab-${filter}`}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleItems.map((project) => {
              const refCode = projectRef(project, projects.items);
              return (
                <motion.div
                  key={project.slug}
                  layout={!reducedMotion}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: reducedMotion ? 0 : 0.24, ease: "easeOut" }}
                  className="h-full"
                >
                  <ProjectCard
                    lang={lang}
                    project={project}
                    refCode={refCode}
                    familyLabel={projects.familyLabels[project.family]}
                    openLabel={projects.openLabel}
                    placeholderText={projects.sheet.placeholder}
                    illustrationText={projects.sheet.illustrationText}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
