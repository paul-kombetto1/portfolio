import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getDictionary, isLang } from "@/lib/content";
import { asset } from "@/lib/asset";
import { withLang } from "@/lib/navigation";
import { SectionLabel } from "@/components/home2/SectionLabel";
import { FlowDiagram, PageHero, Pill, Prose, StatList, hasMediaSrc } from "@/components/pages/Blocks";

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLang(params.lang)) return {};
  const dict = getDictionary(params.lang);
  return { title: `${dict.aiIot.hero.title} · ${dict.profile.name}`, description: dict.aiIot.hero.text };
}

export default function AiIotPage({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) notFound();
  const lang = params.lang;
  const dict = getDictionary(lang);
  const { aiIot } = dict;
  const projectCta = dict.home.selectedWork.items[0].cta;
  const singleProject = aiIot.projects.length === 1;

  return (
    <>
      <PageHero
        scene="1"
        accent="ai"
        index="01"
        eyebrow={aiIot.hero.eyebrow}
        title={aiIot.hero.title}
        subtitle={aiIot.hero.subtitle}
        text={aiIot.hero.text}
        media={aiIot.hero.media}
      />

      <section data-scene="2" className="relative border-t border-white/[0.07] py-20 sm:py-28">
        <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
          <Prose block={aiIot.technicalStory} accent="ai" index="02" />
        </div>
      </section>

      <section data-scene="1" className="relative border-t border-white/[0.07] py-16 sm:py-24">
        <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
          <StatList stats={aiIot.stats} accent="ai" />
        </div>
      </section>

      <section id="projects" data-scene="2" className="relative scroll-mt-20 border-t border-white/[0.07] py-20 sm:py-28">
        <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
          <SectionLabel index="03" label={aiIot.projectsTitle} />
          <p
            data-scrub
            className="mt-8 max-w-3xl text-balance font-display text-xl font-semibold leading-snug tracking-[-0.015em] text-ink-900 sm:text-2xl lg:text-3xl"
          >
            {aiIot.projectsIntro}
          </p>

          <div className={`mt-12 grid gap-6 ${singleProject ? "" : "md:grid-cols-2"}`}>
            {aiIot.projects.map((project, i) => {
              const index = String(i + 1).padStart(2, "0");
              const showCover = hasMediaSrc(project.coverMedia);

              return (
                <Link
                  key={project.slug}
                  href={withLang(lang, `/ai-iot/projects/${project.slug}`)}
                  data-reveal
                  data-reveal-delay={String((i % 2) * 0.08)}
                  className={`glass group relative overflow-hidden rounded-3xl transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-white/20 ${
                    singleProject ? "grid lg:grid-cols-[1fr,1.05fr]" : "flex flex-col"
                  }`}
                >
                  <div
                    className={`relative overflow-hidden border-white/[0.07] bg-gradient-to-br from-white/[0.03] to-transparent ${
                      singleProject ? "border-b lg:border-b-0 lg:border-r" : "border-b"
                    }`}
                  >
                    {showCover ? (
                      <div className="aspect-[16/10] h-full w-full">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={asset(project.coverMedia.src ?? "")}
                          alt={project.coverMedia.alt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                    ) : (
                      <FlowDiagram steps={project.architectureSteps} index={index} accent="ai" />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 lg:p-10">
                    <div>
                      <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-400">
                        <span className="text-signal">{index}</span>
                        <span>·</span>
                        <span>{project.category}</span>
                      </p>
                      <h3 className="mt-3 flex items-start justify-between gap-4 text-balance font-display text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
                        {project.title}
                        <ArrowUpRight
                          size={22}
                          className="mt-1 shrink-0 text-ink-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
                        />
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{project.summary}</p>
                    </div>

                    <div className="mt-6 space-y-5">
                      <ul className="flex flex-wrap gap-1.5">
                        {project.hardware.map((item) => (
                          <li key={item}>
                            <Pill label={item} />
                          </li>
                        ))}
                      </ul>
                      <span className="inline-flex items-center gap-2 border-b border-white/25 pb-1 font-mono text-xs uppercase tracking-[0.16em] text-ink-900 transition-colors group-hover:border-signal group-hover:text-signal">
                        {projectCta}
                        <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
