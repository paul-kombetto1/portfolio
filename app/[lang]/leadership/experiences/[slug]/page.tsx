import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Lang } from "@/lib/types";
import { getDictionary, isLang, LANGS } from "@/lib/content";
import { withLang } from "@/lib/navigation";
import content_fr from "@/content/fr";
import { SectionLabel } from "@/components/home2/SectionLabel";
import { GallerySection, PageHero, hasMediaSrc } from "@/components/pages/Blocks";

export function generateStaticParams() {
  return LANGS.flatMap((lang) => content_fr.leadership.experiences.map((e) => ({ lang, slug: e.slug })));
}

export function generateMetadata({ params }: { params: { lang: string; slug: string } }): Metadata {
  if (!isLang(params.lang)) return {};
  const dict = getDictionary(params.lang);
  const exp = dict.leadership.experiences.find((e) => e.slug === params.slug);
  if (!exp) return {};
  return { title: `${exp.title} · ${dict.profile.name}`, description: exp.text };
}

const LABELS: Record<Lang, { back: string; gallery: string }> = {
  fr: { back: "Retour à Leadership", gallery: "Galerie" },
  en: { back: "Back to Leadership", gallery: "Gallery" },
};

export default function ExperienceDetailPage({ params }: { params: { lang: string; slug: string } }) {
  if (!isLang(params.lang)) notFound();
  const lang = params.lang;
  const dict = getDictionary(lang);
  const exp = dict.leadership.experiences.find((e) => e.slug === params.slug);
  if (!exp) notFound();
  const t = LABELS[lang];
  const hasGallery = exp.gallery.some(hasMediaSrc);

  return (
    <>
      <PageHero
        scene="3"
        accent="leadership"
        backHref={withLang(lang, "/leadership")}
        backLabel={t.back}
        eyebrow={exp.organization}
        title={exp.title}
        meta={`${exp.role} · ${exp.period}`}
        media={exp.media}
      />

      <section data-scene="0" className="relative border-t border-white/[0.07] py-20 sm:py-28">
        <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
          <div data-reveal className="glass rounded-3xl p-7 sm:p-10 lg:p-12">
            <p className="max-w-3xl text-[15px] leading-relaxed text-ink-500 sm:text-base">{exp.text}</p>
            {exp.signature && (
              <p className="mt-8 max-w-2xl border-l-2 border-gold-400/70 pl-5 font-display text-xl font-medium italic leading-snug text-ink-900 sm:text-2xl">
                {exp.signature}
              </p>
            )}
          </div>
        </div>
      </section>

      {hasGallery && (
        <section data-scene="3" className="relative border-t border-white/[0.07] py-20 sm:py-28">
          <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
            <SectionLabel index="02" label={t.gallery} />
            <div className="mt-10">
              <GallerySection items={exp.gallery} />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
