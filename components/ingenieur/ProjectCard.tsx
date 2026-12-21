import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Lang } from "@/lib/types";
import type { EngProject } from "@/lib/eng-types";
import { MediaFrame } from "./MediaFrame";
import { FAMILY_STYLES } from "./family-theme";

interface ProjectCardProps {
  lang: Lang;
  project: EngProject;
  familyLabel: string;
  openLabel: string;
  placeholderText: string;
  illustrationText?: string;
  large?: boolean;
}

export function ProjectCard({
  lang,
  project,
  familyLabel,
  openLabel,
  placeholderText,
  illustrationText,
  large = false,
}: ProjectCardProps) {
  const style = FAMILY_STYLES[project.family];
  const topStack = (project.stack ?? []).slice(0, 3);

  return (
    <Link
      href={`/ingenieur/${lang}/projets/${project.slug}/`}
      aria-label={`${project.title} — ${openLabel}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border-2 border-[#2563EB]/60 bg-white shadow-[0_12px_32px_-20px_rgba(37,99,235,0.35)] transition-[border-color,box-shadow] duration-300 hover:border-[#2563EB] hover:shadow-[0_28px_56px_-24px_rgba(37,99,235,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
    >
      <div className="relative border-b-2 border-[#2563EB]/60 transition-colors duration-300 group-hover:border-[#2563EB]">
        <MediaFrame
          media={{ ...project.cover, credit: undefined }}
          ratio="16/10"
          placeholderText={placeholderText}
          illustrationText={illustrationText}
          showCaption={false}
          rounded="none"
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-3.5 z-10 flex h-10 w-10 translate-y-1 items-center justify-center rounded-full bg-white text-[#0A1633] opacity-0 shadow-[0_6px_16px_rgba(10,22,51,0.14)] transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none"
        >
          <ArrowUpRight size={18} />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#64748B]">
          <span className={`h-2 w-2 shrink-0 rounded-full ${style.dot}`} aria-hidden="true" />
          <span>{familyLabel}</span>
          {project.year ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-xs">{project.year}</span>
            </>
          ) : null}
          {project.badge ? (
            <span className="ml-auto rounded-full bg-[#EEF4FF] px-2.5 py-0.5 text-xs font-medium text-[#2563EB]">
              {project.badge}
            </span>
          ) : null}
        </div>

        <h3
          className={`mt-2.5 font-eng font-semibold tracking-[-0.025em] text-[#0A1633] transition-colors group-hover:text-[#2563EB] text-balance ${large ? "text-2xl leading-[1.15] lg:text-[28px]" : "text-xl leading-[1.2] lg:text-[22px]"
            }`}
        >
          {project.title}
        </h3>

        <p
          className={`mt-2 text-[15px] leading-relaxed text-[#475569] ${large ? "" : "line-clamp-2"
            }`}
        >
          {project.tagline}
        </p>

        {topStack.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
            {topStack.map((tech) => (
              <li
                key={tech}
                className="rounded-full bg-[#F1F5F9] px-3 py-1 font-sans text-[13px] text-[#475569]"
              >
                {tech}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <span className="sr-only">{openLabel}</span>
    </Link>
  );
}
