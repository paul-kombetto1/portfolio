import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Lang } from "@/lib/types";
import type { EngDictionary, EngProject } from "@/lib/eng-types";
import { projectRef } from "@/lib/eng-content";
import { SectionHead } from "./SectionHead";
import { MediaFrame } from "./MediaFrame";
import { CornerBrackets } from "./CornerBrackets";
import { FAMILY_STYLES } from "./family-theme";

interface FeaturedSectionProps {
  lang: Lang;
  featured: EngDictionary["featured"];
  projects: EngDictionary["projects"];
}

function FeaturedCard({
  lang,
  project,
  allItems,
  familyLabel,
  openLabel,
  placeholderText,
  illustrationText,
  primary = false,
}: {
  lang: Lang;
  project: EngProject;
  allItems: EngProject[];
  familyLabel: string;
  openLabel: string;
  placeholderText: string;
  illustrationText?: string;
  primary?: boolean;
}) {
  const style = FAMILY_STYLES[project.family];
  const refCode = projectRef(project, allItems);

  return (
    <Link
      href={`/ingenieur/${lang}/projets/${project.slug}/`}
      className={`group relative flex h-full flex-col justify-between border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(30,64,175,0.15)] transition-all duration-300 hover:-translate-y-1 sm:p-6 ${style.hoverBorder}`}
    >
      <CornerBrackets tone={project.family} size="sm" />

      {primary ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-10">
          <MediaFrame
            media={{ ...project.cover, credit: undefined }}
            ratio="16/10"
            color={project.family}
            placeholderText={placeholderText}
            illustrationText={illustrationText}
            figCode={refCode}
          />
          <div className="flex flex-col">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
                <span className="text-[#64748B]">REF {refCode}</span>
                <span className={`border px-2 py-0.5 font-medium ${style.badge}`}>{familyLabel}</span>
              </div>

              {project.badge ? (
                <span
                  className={`border px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] ${style.badge}`}
                >
                  {project.badge}
                </span>
              ) : null}
            </div>
            <h3 className="font-display text-3xl font-bold tracking-[-0.035em] text-[#0B1B3F] text-balance sm:text-4xl">
              {project.title}
            </h3>

            <p className="mt-3 text-base leading-relaxed text-[#334155] text-balance sm:text-lg">
              {project.tagline}
            </p>
            {project.outcome ? (
              <p className={`mt-5 border-l-2 pl-4 text-sm leading-relaxed text-[#334155] ${style.bracket}`}>
                {project.outcome}
              </p>
            ) : null}
            <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4 font-mono text-xs font-medium uppercase tracking-[0.14em]">
              <span className={style.text}>{openLabel}</span>
              <ArrowRight
                size={15}
                className={`${style.text} transition-transform duration-300 group-hover:translate-x-1`}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      ) : (
        <>
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
                <span className="text-[#64748B]">REF {refCode}</span>
                <span className={`border px-2 py-0.5 font-medium ${style.badge}`}>{familyLabel}</span>
              </div>

              {project.badge ? (
                <span
                  className={`border px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] ${style.badge}`}
                >
                  {project.badge}
                </span>
              ) : null}
            </div>

            <MediaFrame
              media={{ ...project.cover, credit: undefined }}
              ratio="16/10"
              color={project.family}
              placeholderText={placeholderText}
              illustrationText={illustrationText}
              figCode={refCode}
            />

            <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.03em] text-[#0B1B3F] text-balance sm:text-2xl">
              {project.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#334155] text-balance sm:text-base">
              {project.tagline}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4 font-mono text-xs font-medium uppercase tracking-[0.14em]">
            <span className={style.text}>{openLabel}</span>
            <ArrowRight
              size={15}
              className={`${style.text} transition-transform duration-300 group-hover:translate-x-1`}
              aria-hidden="true"
            />
          </div>
        </>
      )}
    </Link>
  );
}

export function FeaturedSection({ lang, featured, projects }: FeaturedSectionProps) {
  const highlighted = projects.items.filter((item) => item.featured).slice(0, 3);
  if (highlighted.length === 0) return null;

  const [lead, ...others] = highlighted;

  return (
    <section id="a-la-une" data-scene="1" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-content px-4 sm:px-8 lg:px-12">
        <SectionHead num="00" label={featured.label} title={featured.title} intro={featured.intro} />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div data-reveal className="md:col-span-2">
            <FeaturedCard
              lang={lang}
              project={lead}
              allItems={projects.items}
              familyLabel={projects.familyLabels[lead.family]}
              openLabel={projects.openLabel}
              placeholderText={projects.sheet.placeholder}
              illustrationText={projects.sheet.illustrationText}
              primary
            />
          </div>

          {others.map((project, index) => (
            <div key={project.slug} data-reveal data-reveal-delay={String((index + 1) * 0.1)}>
              <FeaturedCard
                lang={lang}
                project={project}
                allItems={projects.items}
                familyLabel={projects.familyLabels[project.family]}
                openLabel={projects.openLabel}
                placeholderText={projects.sheet.placeholder}
                illustrationText={projects.sheet.illustrationText}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
