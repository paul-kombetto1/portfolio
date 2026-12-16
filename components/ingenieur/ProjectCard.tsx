import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Lang } from "@/lib/types";
import type { EngProject } from "@/lib/eng-types";
import { MediaFrame } from "./MediaFrame";
import { CornerBrackets } from "./CornerBrackets";
import { FAMILY_STYLES } from "./family-theme";

interface ProjectCardProps {
  lang: Lang;
  project: EngProject;
  refCode: string;
  familyLabel: string;
  openLabel: string;
  placeholderText: string;
}

export function ProjectCard({
  lang,
  project,
  refCode,
  familyLabel,
  openLabel,
  placeholderText,
}: ProjectCardProps) {
  const style = FAMILY_STYLES[project.family];
  const topStack = (project.stack ?? []).slice(0, 3);

  return (
    <Link
      href={`/ingenieur/${lang}/projets/${project.slug}/`}
      className={`group glass relative flex h-full flex-col justify-between p-5 transition-all duration-300 hover:-translate-y-1 ${style.hoverBorder}`}
    >
      <CornerBrackets tone={project.family} size="sm" />

      <div>
        <MediaFrame
          media={project.cover}
          ratio="16/10"
          color={project.family}
          placeholderText={placeholderText}
          figCode={refCode}
        />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
          <div className="flex items-center gap-2">
            <span className="text-ink-400">REF {refCode}</span>
            <span className={`border px-2 py-0.5 ${style.badge}`}>{familyLabel}</span>
          </div>

          <div className="flex items-center gap-2">
            {project.badge ? (
              <span className={`border px-2 py-0.5 ${style.badge}`}>{project.badge}</span>
            ) : null}
            {project.year ? <span className="text-ink-400">{project.year}</span> : null}
          </div>
        </div>

        <h3 className="mt-3 font-display text-lg font-bold tracking-[-0.025em] text-ink-900 sm:text-xl text-balance">
          {project.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-ink-600 text-balance">{project.tagline}</p>

        {topStack.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
            {topStack.map((tech) => (
              <li
                key={tech}
                className="border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-ink-500"
              >
                {tech}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-3.5 font-mono text-[11px] uppercase tracking-[0.14em]">
        <span className={style.text}>{openLabel}</span>
        <ArrowRight
          size={14}
          className={`${style.text} transition-transform duration-300 group-hover:translate-x-1`}
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
