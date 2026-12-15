import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight, Award, HeartHandshake } from "lucide-react";
import type { Lang } from "@/lib/types";
import { getDictionary, isLang } from "@/lib/content";
import { withLang } from "@/lib/navigation";
import { SectionLabel } from "@/components/home2/SectionLabel";
import { MediaFrame, PageHero, PhotoPrint, Prose, hasMediaSrc } from "@/components/pages/Blocks";

const LABELS: Record<
  Lang,
  {
    discover: string;
    learning: string;
    situation: string;
    challenge: string;
    action: string;
    lesson: string;
  }
> = {
  fr: {
    discover: "Découvrir",
    learning: "Ce que j'ai appris",
    situation: "Situation",
    challenge: "Défi",
    action: "Action",
    lesson: "Leçon",
  },
  en: {
    discover: "Discover",
    learning: "What I learned",
    situation: "Situation",
    challenge: "Challenge",
    action: "Action",
    lesson: "Lesson",
  },
};

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLang(params.lang)) return {};
  const dict = getDictionary(params.lang);
  return { title: `${dict.leadership.hero.title} · ${dict.profile.name}`, description: dict.leadership.hero.text };
}

export default function LeadershipPage({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) notFound();
  const lang = params.lang;
  const dict = getDictionary(lang);
  const { leadership } = dict;
  const t = LABELS[lang];

  return (
    <>
      <PageHero
        scene="3"
        accent="leadership"
        index="01"
        eyebrow={leadership.hero.eyebrow}
        title={leadership.hero.title}
        subtitle={leadership.hero.subtitle}
        text={leadership.hero.text}
        media={leadership.hero.media}
      />

      <section data-scene="0" className="relative border-t border-white/[0.07] py-20 sm:py-28">
        <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
          <Prose block={leadership.journey} accent="leadership" index="02" />
        </div>
      </section>

      <section data-scene="3" className="relative border-t border-white/[0.07] py-20 sm:py-28">
        <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
          <SectionLabel index="03" label={leadership.experiencesTitle} />

          <div className="mt-12 space-y-8">
            {leadership.experiences.map((exp, i) => {
              const showMedia = hasMediaSrc(exp.media);
              const index = String(i + 1).padStart(2, "0");

              return (
                <article
                  key={exp.slug}
                  data-reveal
                  className={`glass relative overflow-hidden rounded-[2rem] ${
                    showMedia ? "grid lg:grid-cols-[1.05fr,0.95fr]" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-10 left-4 select-none font-display text-[10rem] font-extrabold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.06)] sm:text-[14rem]"
                  >
                    {index}
                  </span>

                  <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                    <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1.5 text-xs font-semibold text-gold-400">
                      <Award size={14} />
                      {exp.organization}
                    </span>
                    <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-400">
                      {exp.role} · {exp.period}
                    </p>
                    <h2
                      data-split
                      className="mt-3 text-balance font-display text-3xl font-bold leading-[1.06] tracking-tight text-ink-900 sm:text-4xl lg:text-5xl"
                    >
                      {exp.title}
                    </h2>
                    <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-500 sm:text-base">{exp.text}</p>
                    <Link
                      href={withLang(lang, `/leadership/experiences/${exp.slug}`)}
                      className="group mt-8 inline-flex w-fit items-center gap-2 border-b border-white/30 pb-1 text-sm font-semibold text-ink-900 transition-colors hover:border-gold-400 hover:text-gold-400"
                    >
                      {t.discover}
                      <ArrowUpRight
                        size={16}
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>

                  {showMedia && (
                    <div className="relative flex items-center justify-center p-7 pt-0 sm:p-10 lg:p-12">
                      {exp.media.fit === "contain" ? (
                        <PhotoPrint media={exp.media} tilt="right" className="w-full max-w-md" />
                      ) : (
                        <MediaFrame media={exp.media} aspect="square" className="w-full" />
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section data-scene="0" className="relative border-t border-white/[0.07] py-20 sm:py-28">
        <div className="mx-auto max-w-content space-y-10 px-6 sm:px-8 lg:px-12">
          {leadership.stories.map((story, i) => {
            const index = String(leadership.experiences.length + i + 1).padStart(2, "0");
            const showMedia = hasMediaSrc(story.media);
            const rows: Array<[string, string]> = [
              [t.situation, story.situation],
              [t.challenge, story.challenge],
              [t.action, story.action],
            ];

            return (
              <article key={story.title} data-reveal className="glass relative overflow-hidden rounded-3xl p-7 sm:p-10 lg:p-12">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-8 right-6 select-none font-display text-[8rem] font-extrabold leading-none text-white/[0.03] sm:text-[11rem]"
                >
                  {index}
                </span>

                <div className={`relative grid gap-10 ${showMedia ? "lg:grid-cols-[1fr,320px] lg:gap-14" : ""}`}>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-400">{index}</p>
                    <h3
                      data-split
                      className="mt-3 text-balance font-display text-3xl font-bold leading-tight tracking-tight text-ink-900 sm:text-4xl"
                    >
                      {story.title}
                    </h3>

                    <div className="mt-8 grid gap-6 md:grid-cols-3">
                      {rows.map(([label, text]) => (
                        <div key={label} className="border-t border-white/[0.08] pt-4">
                          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-400">{label}</p>
                          <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{text}</p>
                        </div>
                      ))}
                    </div>

                    <p className="mt-8 max-w-2xl border-l-2 border-gold-400/70 pl-4 font-display text-lg italic leading-snug text-ink-900 sm:text-xl">
                      {story.lesson}
                    </p>
                  </div>

                  {showMedia && (
                    <div className="self-center">
                      {story.media.fit === "contain" ? (
                        <PhotoPrint media={story.media} tilt="left" />
                      ) : (
                        <MediaFrame media={story.media} aspect="square" />
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section data-scene="3" className="relative border-t border-white/[0.07] py-20 sm:py-28">
        <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
          <SectionLabel index="04" label={leadership.volunteeringTitle} />
          <p
            data-scrub
            className="mt-8 max-w-3xl text-balance font-display text-xl font-semibold leading-snug tracking-[-0.015em] text-ink-900 sm:text-2xl lg:text-3xl"
          >
            {leadership.volunteeringIntro}
          </p>

          <div className="mt-12 space-y-6">
            {leadership.volunteering.map((entry, i) => {
              const showMedia = hasMediaSrc(entry.media);
              return (
                <article
                  key={entry.organization}
                  data-reveal
                  data-reveal-delay={String(i * 0.08)}
                  className={`glass rounded-3xl p-7 sm:p-10 ${showMedia ? "grid items-start gap-8 md:grid-cols-[200px,1fr]" : ""}`}
                >
                  {showMedia && <MediaFrame media={entry.media} aspect="square" />}

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-400">
                        <HeartHandshake size={14} className="text-gold-400" />
                        {entry.period}
                      </span>
                      <span className="rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-gold-400">
                        {entry.organization}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
                      {entry.role}
                    </h3>
                    <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-500 sm:text-base">
                      {entry.contribution}
                    </p>
                    <p className="mt-6 max-w-3xl border-l-2 border-gold-400/70 pl-4 text-sm leading-relaxed text-ink-600">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold-400">
                        {t.learning} —{" "}
                      </span>
                      {entry.learning}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
