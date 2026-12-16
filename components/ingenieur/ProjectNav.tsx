"use client";

import { useEffect, useState } from "react";
import type { EngDictionary, ProjectFamily } from "@/lib/eng-types";
import { FAMILY_STYLES } from "./family-theme";
import { scrollToHash } from "@/components/motion/MotionProvider";

interface ProjectNavProps {
  label: string;
  groups: { family: ProjectFamily; title: string; count: number }[];
}

function stripMarkup(text: string): string {
  return text.replace(/\*/g, "");
}

export function ProjectNav({ label, groups }: ProjectNavProps) {
  const [activeFamily, setActiveFamily] = useState<ProjectFamily | null>(groups[0]?.family ?? null);

  useEffect(() => {
    const elements = groups
      .map((group) => document.getElementById(`projets-${group.family}`))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const family = visible[0].target.id.replace("projets-", "") as ProjectFamily;
          setActiveFamily(family);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [groups]);

  return (
    <div className="sticky top-[84px] z-30 mb-14 flex justify-start lg:justify-center">
      <nav
        aria-label={label}
        className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-[#E6EBF2] bg-white/85 p-1.5 shadow-[0_8px_24px_-12px_rgba(10,22,51,0.12)] backdrop-blur-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {groups.map((group) => {
          const style = FAMILY_STYLES[group.family];
          const isActive = activeFamily === group.family;
          const hash = `#projets-${group.family}`;
          return (
            <a
              key={group.family}
              href={hash}
              onClick={(e) => {
                e.preventDefault();
                setActiveFamily(group.family);
                scrollToHash(hash);
                window.history.replaceState(null, "", hash);
              }}
              aria-current={isActive ? "true" : undefined}
              className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${isActive
                  ? "bg-[#0A1633] text-white"
                  : "text-[#475569] hover:bg-[#F7F9FC] hover:text-[#0A1633]"
                }`}
            >
              <span className={`h-2 w-2 shrink-0 rounded-full ${style.dot}`} aria-hidden="true" />
              <span>{stripMarkup(group.title)}</span>
              <span className={`text-xs ${isActive ? "text-white/70" : "text-[#94A3B8]"}`}>
                {group.count}
              </span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
