import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Cpu, Layers } from "lucide-react";
import type { Lang } from "@/lib/types";
import { getDictionary, isLang, LANGS } from "@/lib/content";
import { withLang } from "@/lib/navigation";
import content_fr from "@/content/fr";
import { SectionLabel } from "@/components/home2/SectionLabel";
import {
  FlowSteps,
  GallerySection,
  MediaFrame,
  PageHero,
  Pill,
  hasMediaSrc,
} from "@/components/pages/Blocks";

export function generateStaticParams() {
  return LANGS.flatMap((lang) => content_fr.aiIot.projects.map((p) => ({ lang, slug: p.slug })));
}

export function generateMetadata({ params }: { params: { lang: string; slug: string } }): Metadata {
  if (!isLang(params.lang)) return {};
  const dict = getDictionary(params.lang);
  const project = dict.aiIot.projects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return { title: `${project.title} · ${dict.profile.name}`, description: project.summary };
}

const LABELS: Record<
  Lang,
  {
    context: string;
    problem: string;
    concept: string;
    architecture: string;
    stack: string;
    hardware: string;
    software: string;
    role: string;
    learnings: string;
    future: string;
    back: string;
    gallery: string;
  }
> = {
  fr: {
    context: "Contexte",
    problem: "Problème",
    concept: "Concept",
    architecture: "Architecture",
    stack: "Matériel & Logiciel",
    hardware: "Hardware",
    software: "Logiciel & plateforme",
    role: "Mon rôle",
    learnings: "Ce que j'ai appris",
    future: "Évolutions possibles",
    back: "Retour à AI & IoT",
    gallery: "Galerie",
  },
  en: {
    context: "Context",
    problem: "Problem",
    concept: "Concept",
    architecture: "Architecture",
    stack: "Hardware & Software",
    hardware: "Hardware",
    software: "Software & Platform",
    role: "My role",
    learnings: "What I learned",
    future: "Future improvements",
    back: "Back to AI & IoT",
    gallery: "Gallery",
  },
};

export default function ProjectDetailPage({ params }: { params: { lang: string; slug: string } }) {
  if (!isLang(params.lang)) notFound();
  const lang = params.lang;
  const dict = getDictionary(lang);
  const project = dict.aiIot.projects.find((p) => p.slug === params.slug);
  if (!project) notFound();
  const t = LABELS[lang];

  const hasGallery = project.gallery.some(hasMediaSrc);
  const hasVideo = hasMediaSrc(project.video);
  const showMediaSection = hasGallery || hasVideo;

  const narrativeCards = [
    { index: "01", label: t.context, text: project.context },
    { index: "02", label: t.problem, text: project.problem },
    { index: "03", label: t.concept, text: project.concept },
  ];

  return (
    <>
      <PageHero
        scene="1"
        accent="ai"
        backHref={withLang(lang, "/ai-iot")}
        backLabel={t.back}
        eyebrow={project.category}
        title={project.title}
        subtitle={project.subtitle}
        media={project.coverMedia}
      />

      <section data-scene="2" className="relative border-t border-white/[0.07] py-20 sm:py-28">
        <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-3">
            {narrativeCards.map((card, i) => (
              <article key={card.label} data-reveal data-reveal-delay={String(i * 0.08)} className="glass rounded-3xl p-6 sm:p-8">
                <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-blue-500">
                  <span className="text-signal">{card.index}</span>
                  <span>·</span>
                  <span>{card.label}</span>
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-ink-500">{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section data-scene="1" className="relative border-t border-white/[0.07] py-20 sm:py-28">
        <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
          <SectionLabel index="01" label={t.architecture} />
          <div className="mt-10">
            <FlowSteps steps={project.architectureSteps} accent="ai" />
          </div>
          <MediaFrame media={project.diagram} aspect="wide" className="mt-10" />
        </div>
      </section>

      <section data-scene="2" className="relative border-t border-white/[0.07] py-20 sm:py-28">
        <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
          <SectionLabel index="02" label={t.stack} />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div data-reveal className="glass rounded-3xl p-6 sm:p-8">
              <h3 className="flex items-center gap-3 font-display text-xl font-bold text-ink-900">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-signal/30 bg-signal/10 text-signal">
                  <Cpu size={16} />
                </span>
                {t.hardware}
              </h3>
              <ul className="mt-6 divide-y divide-white/[0.07]">
                {project.hardware.map((item) => (
                  <li key={item} className="py-3 font-mono text-xs uppercase tracking-[0.1em] text-ink-600">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal data-reveal-delay="0.08" className="glass rounded-3xl p-6 sm:p-8">
              <h3 className="flex items-center gap-3 font-display text-xl font-bold text-ink-900">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-500">
                  <Layers size={16} />
                </span>
                {t.software}
              </h3>
              <ul className="mt-6 divide-y divide-white/[0.07]">
                {project.software.map((item) => (
                  <li key={item} className="py-3 text-sm text-ink-600">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <MediaFrame media={project.screenshot} aspect="wide" className="mt-10" />
        </div>
      </section>

      <section data-scene="1" className="relative border-t border-white/[0.07] py-20 sm:py-28">
        <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
          <SectionLabel index="03" label={t.role} />
          <div data-reveal className="glass mt-10 rounded-3xl border-l-2 border-signal/70 p-7 sm:p-10">
            <p className="max-w-3xl font-display text-xl font-medium leading-relaxed text-ink-900 sm:text-2xl">
              {project.role}
            </p>
          </div>
        </div>
      </section>

      {showMediaSection && (
        <section data-scene="2" className="relative border-t border-white/[0.07] py-20 sm:py-28">
          <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
            <SectionLabel index="04" label={t.gallery} />
            {hasGallery && (
              <div className="mt-10">
                <GallerySection items={project.gallery} />
              </div>
            )}
            <MediaFrame media={project.video} aspect="wide" className="mt-10" />
          </div>
        </section>
      )}

      <section
        data-scene={showMediaSection ? "1" : "2"}
        className="relative border-t border-white/[0.07] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
          <div className="grid gap-6 md:grid-cols-2">
            <div data-reveal className="glass rounded-3xl p-6 sm:p-8">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-signal">{t.learnings}</h3>
              <ul className="mt-6 space-y-4">
                {project.learnings.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink-600">
                    <span className="mt-[0.65em] h-px w-3 shrink-0 bg-signal/80" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal data-reveal-delay="0.08" className="glass rounded-3xl p-6 sm:p-8">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-blue-500">{t.future}</h3>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.futureImprovements.map((item) => (
                  <li key={item}>
                    <Pill label={item} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
