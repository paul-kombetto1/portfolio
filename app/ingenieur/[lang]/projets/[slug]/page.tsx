import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import {
  ENG_LANGS,
  getEngDictionary,
  getProject,
  getProjects,
  isEngLang,
  projectRef,
} from "@/lib/eng-content";
import { MediaFrame } from "@/components/ingenieur/MediaFrame";
import { FlowDiagram } from "@/components/ingenieur/FlowDiagram";
import { CornerBrackets } from "@/components/ingenieur/CornerBrackets";
import { FAMILY_STYLES } from "@/components/ingenieur/family-theme";

export function generateStaticParams() {
  return ENG_LANGS.flatMap((lang) =>
    getProjects(lang).map((project) => ({
      lang,
      slug: project.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string; slug: string };
}): Promise<Metadata> {
  if (!isEngLang(params.lang)) return {};
  const project = getProject(params.lang, params.slug);
  if (!project) return {};

  return {
    title: `${project.title} · Paul KOMBETTO`,
    description: project.tagline,
  };
}

export default function ProjectDetailPage({
  params,
}: {
  params: { lang: string; slug: string };
}) {
  if (!isEngLang(params.lang)) notFound();
  const project = getProject(params.lang, params.slug);
  if (!project) notFound();

  const dict = getEngDictionary(params.lang);
  const { items, familyLabels, backLabel, nextLabel, sheet } = dict.projects;
  const refCode = projectRef(project, items);
  const style = FAMILY_STYLES[project.family];
  const sceneId = project.family === "ai" ? "2" : "1";

  const metaFields = [
    project.setting ? { label: sheet.setting, value: project.setting } : null,
    project.year ? { label: sheet.year, value: project.year } : null,
    project.role ? { label: sheet.role, value: project.role } : null,
  ].filter((item): item is { label: string; value: string } => item !== null);

  const hasRightNarrative = Boolean((project.contributions && project.contributions.length > 0) || project.outcome);

  const currentIndex = items.findIndex((item) => item.slug === project.slug);
  const nextProject = items[(currentIndex + 1) % items.length];
  const nextRefCode = projectRef(nextProject, items);

  return (
    <article data-scene={sceneId} className="pb-20 pt-28 sm:pb-28 sm:pt-32">
      <div className="mx-auto max-w-content px-4 sm:px-8 lg:px-12">
        <div
          data-reveal
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4 font-mono text-xs uppercase tracking-[0.14em]"
        >
          <Link
            href={`/ingenieur/${params.lang}/#projets`}
            className="inline-flex items-center gap-2 text-[#475569] transition-colors hover:text-[#2563EB]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>
          <span className={`font-medium ${style.text}`}>REF {refCode}</span>
        </div>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]">
            <span className={`border px-2.5 py-1 font-medium ${style.badge}`}>
              {familyLabels[project.family]}
            </span>
            {project.badge ? (
              <span className={`border px-2.5 py-1 font-medium ${style.badge}`}>{project.badge}</span>
            ) : null}
          </div>

          <h1
            data-split
            className="mt-5 font-display text-3xl font-bold leading-[1.02] tracking-[-0.035em] text-[#0B1B3F] sm:text-5xl lg:text-6xl text-balance"
          >
            {project.title}
          </h1>

          <p
            data-reveal
            data-reveal-delay="0.1"
            className="mt-4 max-w-3xl text-balance text-lg leading-relaxed text-[#334155] sm:text-xl"
          >
            {project.tagline}
          </p>

          {metaFields.length > 0 ? (
            <dl
              data-reveal
              data-reveal-delay="0.15"
              className={`mt-8 grid grid-cols-1 gap-px border border-[#E2E8F0] bg-[#E2E8F0] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(30,64,175,0.15)] ${metaFields.length === 1 ? "sm:grid-cols-1" : metaFields.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}
            >
              {metaFields.map((meta) => (
                <div key={meta.label} className="bg-white p-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
                    {meta.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-[#0B1B3F]">{meta.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </header>

        <div data-reveal data-reveal-delay="0.15" className="mt-10">
          <MediaFrame
            media={project.cover}
            ratio="16/10"
            color={project.family}
            placeholderText={sheet.placeholder}
            illustrationText={sheet.illustrationText}
            figCode={refCode}
            priority
          />
        </div>

        {project.flow && project.flow.length > 0 ? (
          <section data-reveal className="mt-14 sm:mt-16">
            <h2 className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-[#64748B]">
              <span className={style.text} aria-hidden="true">
                {"// "}
              </span>
              {sheet.flow}
            </h2>
            <FlowDiagram steps={project.flow} color={project.family} />
          </section>
        ) : null}

        <section className="mt-14 grid grid-cols-1 gap-8 sm:mt-16 lg:grid-cols-12">
          <div className={`space-y-6 ${hasRightNarrative ? "lg:col-span-6" : "lg:col-span-12"}`}>
            {project.problem ? (
              <div
                data-reveal
                className="relative border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(30,64,175,0.15)]"
              >
                <CornerBrackets tone="neutral" size="sm" />
                <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#64748B]">
                  {sheet.problem}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#334155]">{project.problem}</p>
              </div>
            ) : null}

            <div
              data-reveal
              className="relative border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(30,64,175,0.15)]"
            >
              <CornerBrackets tone={project.family} size="sm" />
              <h2 className={`font-mono text-xs font-medium uppercase tracking-[0.18em] ${style.text}`}>
                {sheet.solution}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#334155]">{project.solution}</p>
            </div>
          </div>

          {hasRightNarrative ? (
            <div className="space-y-6 lg:col-span-6">
              {project.contributions && project.contributions.length > 0 ? (
                <div
                  data-reveal
                  className="relative border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(30,64,175,0.15)]"
                >
                  <CornerBrackets tone="neutral" size="sm" />
                  <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#64748B]">
                    {sheet.contributions}
                  </h2>
                  <ol className="mt-4 space-y-3">
                    {project.contributions.map((step, idx) => (
                      <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                        <span className={`mt-0.5 font-mono text-xs font-medium ${style.text}`}>
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}

              {project.outcome ? (
                <div
                  data-reveal
                  className={`relative border bg-[#F5F8FF] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(30,64,175,0.15)] ${style.border}`}
                >
                  <CornerBrackets tone={project.family} size="md" />
                  <h2 className={`font-mono text-xs font-medium uppercase tracking-[0.18em] ${style.text}`}>
                    {sheet.outcome}
                  </h2>
                  <p className="mt-3 font-display text-lg font-semibold leading-snug text-[#0B1B3F] sm:text-xl">
                    {project.outcome}
                  </p>
                </div>
              ) : null}
            </div>
          ) : null}
        </section>

        {project.stack && project.stack.length > 0 ? (
          <section data-reveal className="mt-14 sm:mt-16">
            <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-[#64748B]">
              <span className={style.text} aria-hidden="true">
                {"// "}
              </span>
              {sheet.stack}
            </h2>
            <ul className="flex flex-wrap gap-2.5">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className={`border bg-[#F5F8FF] px-3.5 py-2 font-mono text-xs text-[#0B1B3F] ${style.border}`}
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {project.gallery.length > 0 ? (
          <section data-reveal className="mt-14 sm:mt-16">
            <h2 className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-[#64748B]">
              <span className={style.text} aria-hidden="true">
                {"// "}
              </span>
              {sheet.gallery}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.gallery.map((item, idx) => {
                const isOddLast =
                  project.gallery.length % 2 === 1 && idx === project.gallery.length - 1;
                return (
                  <MediaFrame
                    key={`${item.label}-${idx}`}
                    media={item}
                    ratio="16/10"
                    color={project.family}
                    placeholderText={sheet.placeholder}
                    illustrationText={sheet.illustrationText}
                    figCode={`${refCode}-${idx + 1}`}
                    className={isOddLast ? "md:col-span-2" : undefined}
                  />
                );
              })}
            </div>
            {sheet.illustrationNote ? (
              <p className="mt-4 flex items-center gap-2 text-xs text-[#64748B]">
                <Info size={14} className="shrink-0" aria-hidden="true" />
                <span>{sheet.illustrationNote}</span>
              </p>
            ) : null}
          </section>
        ) : null}

        {project.video ? (
          <section data-reveal className="mt-14 sm:mt-16">
            <h2 className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-[#64748B]">
              <span className={style.text} aria-hidden="true">
                {"// "}
              </span>
              {sheet.video}
            </h2>
            <MediaFrame
              media={project.video}
              ratio="16/9"
              color={project.family}
              placeholderText={sheet.placeholder}
              illustrationText={sheet.illustrationText}
              video
              figCode={`${refCode}-VID`}
            />
          </section>
        ) : null}

        <nav
          aria-label={nextLabel}
          className="mt-16 flex flex-col justify-between gap-4 border-t border-[#E2E8F0] pt-8 sm:flex-row sm:items-center"
        >
          <Link
            href={`/ingenieur/${params.lang}/#projets`}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#475569] transition-colors hover:text-[#2563EB]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>

          <Link
            href={`/ingenieur/${params.lang}/projets/${nextProject.slug}/`}
            className={`group relative flex items-center justify-between gap-4 border border-[#E2E8F0] bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(30,64,175,0.15)] transition-all hover:-translate-y-0.5 sm:min-w-[320px] ${FAMILY_STYLES[nextProject.family].hoverBorder}`}
          >
            <CornerBrackets tone={nextProject.family} size="sm" />
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#64748B]">
                {nextLabel} · {nextRefCode}
              </p>
              <p className="mt-1 truncate font-display text-base font-bold text-[#0B1B3F]">
                {nextProject.title}
              </p>
            </div>
            <ArrowRight
              size={16}
              className={`shrink-0 ${FAMILY_STYLES[nextProject.family].text} transition-transform group-hover:translate-x-1`}
              aria-hidden="true"
            />
          </Link>
        </nav>
      </div>
    </article>
  );
}
