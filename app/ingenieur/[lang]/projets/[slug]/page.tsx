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
} from "@/lib/eng-content";
import { MediaFrame } from "@/components/ingenieur/MediaFrame";
import { FlowDiagram } from "@/components/ingenieur/FlowDiagram";
import { Emph } from "@/components/ingenieur/Emph";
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
    title: `${project.title.replace(/\*/g, "")} · Paul KOMBETTO`,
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
  const style = FAMILY_STYLES[project.family];
  const sceneId = project.family === "ai" ? "2" : "1";

  const metaFields = [
    project.setting ? { label: sheet.setting, value: project.setting } : null,
    project.year ? { label: sheet.year, value: project.year } : null,
    project.role ? { label: sheet.role, value: project.role } : null,
  ].filter((item): item is { label: string; value: string } => item !== null);

  const currentIndex = items.findIndex((item) => item.slug === project.slug);
  const nextProject = items[(currentIndex + 1) % items.length];

  return (
    <article data-scene={sceneId} className="bg-[#F4F7FC] pb-24 pt-28 sm:pb-32 sm:pt-36">
      <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <div data-reveal>
          <Link
            href={`/ingenieur/${params.lang}/#projets`}
            className="inline-flex items-center gap-2 rounded-full border border-[#E6EBF2] bg-white px-4 py-2 text-sm font-medium text-[#0A1633] shadow-[0_1px_2px_rgba(10,22,51,0.04)] transition-colors hover:border-[#0A1633] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>
        </div>

        <header className="mt-10">
          <div className="flex flex-wrap items-center gap-2.5 text-sm text-[#64748B]">
            <span className={`h-2 w-2 rounded-full ${style.dot}`} aria-hidden="true" />
            <span className="font-medium text-[#0A1633]">{familyLabels[project.family]}</span>
            {project.year ? (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-xs">{project.year}</span>
              </>
            ) : null}
            {project.badge ? (
              <span className="rounded-full bg-[#EEF4FF] px-3 py-0.5 text-xs font-medium text-[#2563EB]">
                {project.badge}
              </span>
            ) : null}
          </div>

          <h1
            data-split
            className="mt-4 max-w-4xl font-eng text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-[#0A1633] sm:text-5xl lg:text-6xl text-balance"
          >
            <Emph text={project.title} />
          </h1>

          <p
            data-reveal
            data-reveal-delay="0.1"
            className="mt-5 max-w-3xl text-balance text-lg leading-relaxed text-[#475569] sm:text-xl"
          >
            {project.tagline}
          </p>

          {metaFields.length > 0 ? (
            <dl
              data-reveal
              data-reveal-delay="0.15"
              className={`mt-10 grid grid-cols-1 gap-6 border-y border-[#E6EBF2] py-6 sm:gap-0 sm:divide-x sm:divide-[#E6EBF2] ${metaFields.length === 1
                  ? "sm:grid-cols-1"
                  : metaFields.length === 2
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-3"
                }`}
            >
              {metaFields.map((meta) => (
                <div key={meta.label} className="sm:px-6 sm:first:pl-0 sm:last:pr-0">
                  <dt className="text-xs font-medium text-[#64748B]">{meta.label}</dt>
                  <dd className="mt-1.5 text-[15px] font-medium text-[#0A1633]">{meta.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </header>

        <div data-reveal data-reveal-delay="0.15" className="mt-12">
          <MediaFrame
            media={project.cover}
            ratio="16/10"
            placeholderText={sheet.placeholder}
            illustrationText={sheet.illustrationText}
            framed
            rounded="3xl"
            priority
          />
        </div>

        {project.flow && project.flow.length > 0 ? (
          <section data-reveal className="mt-16 sm:mt-20">
            <h2 className="mb-6 font-eng text-2xl font-semibold tracking-[-0.03em] text-[#0A1633]">
              {sheet.flow}
            </h2>
            <FlowDiagram steps={project.flow} color={project.family} />
          </section>
        ) : null}

        <div className="mt-16 divide-y divide-[#E6EBF2] border-t border-[#E6EBF2] sm:mt-20">
          {project.problem ? (
            <section
              data-reveal
              className="grid grid-cols-1 gap-4 py-10 lg:grid-cols-12 lg:gap-12"
            >
              <h2 className="font-eng text-2xl font-semibold tracking-[-0.03em] text-[#0A1633] lg:col-span-4">
                {sheet.problem}
              </h2>
              <p className="text-[17px] leading-relaxed text-[#475569] lg:col-span-8">
                {project.problem}
              </p>
            </section>
          ) : null}

          <section
            data-reveal
            className="grid grid-cols-1 gap-4 py-10 lg:grid-cols-12 lg:gap-12"
          >
            <h2 className="font-eng text-2xl font-semibold tracking-[-0.03em] text-[#0A1633] lg:col-span-4">
              {sheet.solution}
            </h2>
            <p className="text-[17px] leading-relaxed text-[#475569] lg:col-span-8">
              {project.solution}
            </p>
          </section>

          {project.highlights && project.highlights.length > 0 ? (
            <section
              data-reveal
              className="grid grid-cols-1 gap-4 py-10 lg:grid-cols-12 lg:gap-12"
            >
              <h2 className="font-eng text-2xl font-semibold tracking-[-0.03em] text-[#0A1633] lg:col-span-4">
                {sheet.highlights}
              </h2>
              <ol className="space-y-3.5 lg:col-span-8">
                {project.highlights.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3.5 text-[17px] leading-relaxed text-[#475569]"
                  >
                    <span className="mt-1 font-mono text-xs font-medium text-[#2563EB]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {project.contributions && project.contributions.length > 0 ? (
            <section
              data-reveal
              className="grid grid-cols-1 gap-4 py-10 lg:grid-cols-12 lg:gap-12"
            >
              <h2 className="font-eng text-2xl font-semibold tracking-[-0.03em] text-[#0A1633] lg:col-span-4">
                {sheet.contributions}
              </h2>
              <ol className="space-y-3.5 lg:col-span-8">
                {project.contributions.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3.5 text-[17px] leading-relaxed text-[#475569]"
                  >
                    <span className="mt-1 font-mono text-xs font-medium text-[#2563EB]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {project.outcome ? (
            <section
              data-reveal
              className="grid grid-cols-1 gap-4 py-10 lg:grid-cols-12 lg:gap-12"
            >
              <h2 className="font-eng text-2xl font-semibold tracking-[-0.03em] text-[#0A1633] lg:col-span-4">
                {sheet.outcome}
              </h2>
              <div className="lg:col-span-8">
                <p className="rounded-2xl bg-[#EEF4FF] p-6 font-eng text-xl font-semibold leading-snug tracking-[-0.02em] text-[#1E3A8A]">
                  {project.outcome}
                </p>
              </div>
            </section>
          ) : null}

          {project.stack && project.stack.length > 0 ? (
            <section
              data-reveal
              className="grid grid-cols-1 gap-4 py-10 lg:grid-cols-12 lg:gap-12"
            >
              <h2 className="font-eng text-2xl font-semibold tracking-[-0.03em] text-[#0A1633] lg:col-span-4">
                {sheet.stack}
              </h2>
              <ul className="flex flex-wrap gap-2 lg:col-span-8">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-[#F1F5F9] px-3.5 py-1.5 font-sans text-[13px] text-[#475569]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        {project.gallery.length > 0 ? (
          <section data-reveal className="mt-16 sm:mt-20">
            <h2 className="mb-8 font-eng text-2xl font-semibold tracking-[-0.03em] text-[#0A1633]">
              {sheet.gallery}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              {project.gallery.map((item, idx) => {
                const isOddLast =
                  project.gallery.length % 2 === 1 && idx === project.gallery.length - 1;
                return (
                  <MediaFrame
                    key={`${item.label}-${idx}`}
                    media={item}
                    ratio="16/10"
                    placeholderText={sheet.placeholder}
                    illustrationText={sheet.illustrationText}
            framed
                    rounded="2xl"
                    className={isOddLast ? "md:col-span-2" : undefined}
                  />
                );
              })}
            </div>
            {sheet.illustrationNote ? (
              <p className="mt-5 flex items-center gap-2 text-xs text-[#64748B]">
                <Info size={14} className="shrink-0" aria-hidden="true" />
                <span>{sheet.illustrationNote}</span>
              </p>
            ) : null}
          </section>
        ) : null}

        {project.video ? (
          <section data-reveal className="mt-16 sm:mt-20">
            <h2 className="mb-8 font-eng text-2xl font-semibold tracking-[-0.03em] text-[#0A1633]">
              {sheet.video}
            </h2>
            <MediaFrame
              media={project.video}
              ratio="16/9"
              placeholderText={sheet.placeholder}
              illustrationText={sheet.illustrationText}
            framed
              rounded="2xl"
              video
            />
          </section>
        ) : null}

        <nav aria-label={nextLabel} className="mt-20 border-t border-[#E6EBF2] pt-12">
          <Link
            href={`/ingenieur/${params.lang}/projets/${nextProject.slug}/`}
            className="group flex items-center justify-between gap-6 rounded-3xl border border-[#E6EBF2] bg-white p-8 shadow-[0_1px_2px_rgba(10,22,51,0.04)] transition-all duration-300 hover:border-[#D5DEEA] hover:bg-white hover:shadow-[0_24px_48px_-24px_rgba(30,58,138,0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:p-10"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#2563EB]">{nextLabel}</p>
              <p className="mt-2 font-eng text-2xl font-semibold tracking-[-0.03em] text-[#0A1633] transition-colors group-hover:text-[#2563EB] sm:text-3xl text-balance">
                {nextProject.title}
              </p>
              <p className="mt-1.5 text-[15px] text-[#475569]">{nextProject.tagline}</p>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E6EBF2] bg-white text-[#0A1633] transition-all group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white">
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        </nav>
      </div>
    </article>
  );
}
