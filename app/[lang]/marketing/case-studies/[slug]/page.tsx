import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Lang } from "@/lib/types";
import { getDictionary, isLang, LANGS } from "@/lib/content";
import { withLang } from "@/lib/navigation";
import content_fr from "@/content/fr";
import { SectionLabel } from "@/components/home2/SectionLabel";
import { FlowSteps, GallerySection, PageHero, Pill, hasMediaSrc } from "@/components/pages/Blocks";

export function generateStaticParams() {
  return LANGS.flatMap((lang) => content_fr.marketing.caseStudies.map((cs) => ({ lang, slug: cs.slug })));
}

export function generateMetadata({ params }: { params: { lang: string; slug: string } }): Metadata {
  if (!isLang(params.lang)) return {};
  const dict = getDictionary(params.lang);
  const cs = dict.marketing.caseStudies.find((c) => c.slug === params.slug);
  if (!cs) return {};
  return { title: `${cs.title} · ${dict.profile.name}`, description: cs.tagline };
}

const LABELS: Record<
  Lang,
  {
    context: string;
    challenge: string;
    approach: string;
    work: string;
    lesson: string;
    back: string;
    gallery: string;
  }
> = {
  fr: {
    context: "Contexte",
    challenge: "Défi",
    approach: "Approche",
    work: "Travail réalisé",
    lesson: "Leçon",
    back: "Retour à Digital Marketing",
    gallery: "Galerie",
  },
  en: {
    context: "Context",
    challenge: "Challenge",
    approach: "Approach",
    work: "Work done",
    lesson: "Lesson",
    back: "Back to Digital Marketing",
    gallery: "Gallery",
  },
};

export default function CaseStudyDetailPage({ params }: { params: { lang: string; slug: string } }) {
  if (!isLang(params.lang)) notFound();
  const lang = params.lang;
  const dict = getDictionary(lang);
  const cs = dict.marketing.caseStudies.find((c) => c.slug === params.slug);
  if (!cs) notFound();
  const t = LABELS[lang];
  const hasGallery = cs.gallery.some(hasMediaSrc);

  return (
    <>
      <PageHero
        scene="4"
        accent="marketing"
        backHref={withLang(lang, "/marketing")}
        backLabel={t.back}
        eyebrow={cs.tagline}
        title={cs.title}
        media={cs.coverMedia}
      />

      <section data-scene="2" className="relative border-t border-white/[0.07] py-20 sm:py-28">
        <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
          <div className="grid gap-6 md:grid-cols-2">
            <article data-reveal className="glass rounded-3xl p-6 sm:p-8">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-400">
                <span className="text-signal">01</span>
                <span>·</span>
                <span>{t.context}</span>
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-500 sm:text-base">{cs.context}</p>
            </article>

            <article data-reveal data-reveal-delay="0.08" className="glass rounded-3xl p-6 sm:p-8">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-400">
                <span className="text-signal">02</span>
                <span>·</span>
                <span>{t.challenge}</span>
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-500 sm:text-base">{cs.challenge}</p>
            </article>
          </div>
        </div>
      </section>

      <section data-scene="4" className="relative border-t border-white/[0.07] py-20 sm:py-28">
        <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
          <SectionLabel index="01" label={t.approach} />
          <div className="mt-10">
            <FlowSteps steps={cs.approachSteps} accent="marketing" />
          </div>
        </div>
      </section>

      <section data-scene="2" className="relative border-t border-white/[0.07] py-20 sm:py-28">
        <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
          <SectionLabel index="02" label={t.work} />
          <ul data-reveal className="mt-8 flex flex-wrap gap-2.5">
            {cs.workDone.map((item) => (
              <li key={item}>
                <Pill label={item} />
              </li>
            ))}
          </ul>

          <blockquote
            data-reveal
            data-reveal-delay="0.1"
            className="glass mt-10 rounded-3xl border-l-2 border-signal/70 p-7 sm:p-10"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">{t.lesson}</p>
            <p className="mt-4 max-w-3xl font-display text-xl font-medium italic leading-snug text-ink-900 sm:text-2xl">
              {cs.lesson}
            </p>
          </blockquote>
        </div>
      </section>

      {hasGallery && (
        <section data-scene="4" className="relative border-t border-white/[0.07] py-20 sm:py-28">
          <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
            <SectionLabel index="03" label={t.gallery} />
            <div className="mt-10">
              <GallerySection items={cs.gallery} />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
