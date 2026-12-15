import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getDictionary, isLang } from "@/lib/content";
import { asset } from "@/lib/asset";
import { withLang } from "@/lib/navigation";
import { SectionLabel } from "@/components/home2/SectionLabel";
import { FlowDiagram, PageHero, Pill, Prose, hasMediaSrc } from "@/components/pages/Blocks";

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLang(params.lang)) return {};
  const dict = getDictionary(params.lang);
  return { title: `${dict.marketing.hero.title} · ${dict.profile.name}`, description: dict.marketing.hero.text };
}

export default function MarketingPage({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) notFound();
  const lang = params.lang;
  const dict = getDictionary(lang);
  const { marketing } = dict;
  const caseCta = dict.home.selectedWork.items[1].cta;

  return (
    <>
      <PageHero
        scene="4"
        accent="marketing"
        index="01"
        eyebrow={marketing.hero.eyebrow}
        title={marketing.hero.title}
        subtitle={marketing.hero.subtitle}
        text={marketing.hero.text}
        media={marketing.hero.media}
      />

      <section data-scene="2" className="relative border-t border-white/[0.07] py-20 sm:py-28">
        <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
          <Prose block={marketing.journey} accent="marketing" index="02" />
        </div>
      </section>

      <section id="case-studies" data-scene="4" className="relative scroll-mt-20 border-t border-white/[0.07] py-20 sm:py-28">
        <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
          <SectionLabel index="03" label={marketing.caseStudiesTitle} />
          <p
            data-scrub
            className="mt-8 max-w-3xl text-balance font-display text-xl font-semibold leading-snug tracking-[-0.015em] text-ink-900 sm:text-2xl lg:text-3xl"
          >
            {marketing.caseStudiesIntro}
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {marketing.caseStudies.map((cs, i) => {
              const index = String(i + 1).padStart(2, "0");
              const showCover = hasMediaSrc(cs.coverMedia);

              return (
                <Link
                  key={cs.slug}
                  href={withLang(lang, `/marketing/case-studies/${cs.slug}`)}
                  data-reveal
                  data-reveal-delay={String((i % 2) * 0.08)}
                  className="glass group relative flex flex-col overflow-hidden rounded-3xl transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-white/20"
                >
                  <div className="relative overflow-hidden border-b border-white/[0.07] bg-gradient-to-br from-white/[0.03] to-transparent">
                    {showCover ? (
                      <div className="aspect-[16/10] w-full">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={asset(cs.coverMedia.src ?? "")}
                          alt={cs.coverMedia.alt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                    ) : (
                      <FlowDiagram steps={cs.approachSteps} index={index} accent="marketing" />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-400">
                        <span className="text-signal">{index}</span>
                        <span>·</span>
                        <span className="line-clamp-1">{cs.tagline}</span>
                      </p>
                      <h3 className="mt-3 flex items-start justify-between gap-4 text-balance font-display text-2xl font-bold tracking-tight text-ink-900">
                        {cs.title}
                        <ArrowUpRight
                          size={22}
                          className="mt-1 shrink-0 text-ink-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
                        />
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{cs.context}</p>
                    </div>

                    <div className="mt-6 space-y-5">
                      <ul className="flex flex-wrap gap-1.5">
                        {cs.workDone.map((item) => (
                          <li key={item}>
                            <Pill label={item} />
                          </li>
                        ))}
                      </ul>
                      <span className="inline-flex items-center gap-2 border-b border-white/25 pb-1 font-mono text-xs uppercase tracking-[0.16em] text-ink-900 transition-colors group-hover:border-signal group-hover:text-signal">
                        {caseCta}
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
