import Link from "next/link";
import { ArrowRight, Award, Camera, Sparkles, Trophy, Users } from "lucide-react";
import type { Lang } from "@/lib/types";
import type { EngDictionary, EngHeroBadge } from "@/lib/eng-types";
import { asset } from "@/lib/asset";
import { Emph } from "./Emph";

interface HeroSectionProps {
  lang: Lang;
  hero: EngDictionary["hero"];
}

const BADGE_ICONS: Record<EngHeroBadge["icon"], typeof Trophy> = {
  trophy: Trophy,
  users: Users,
  award: Award,
  sparkles: Sparkles,
};

export function HeroSection({ lang, hero }: HeroSectionProps) {
  const badges = (hero.badges ?? []).slice(0, 2);
  const orgs = hero.orgs ?? [];

  return (
    <section
      id="top"
      data-scene="1"
      className="relative overflow-hidden bg-[#F4F7FC] pb-12 pt-28 sm:pb-16 sm:pt-36 lg:pb-16 lg:pt-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(48% 44% at 80% 28%, rgba(37, 99, 235, 0.16) 0%, transparent 72%), radial-gradient(42% 38% at 15% 12%, rgba(96, 165, 250, 0.14) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-7">
            <div
              data-reveal
              className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-[#E6EBF2] bg-white px-3.5 py-1.5 text-[13px] text-[#475569] shadow-[0_1px_2px_rgba(10,22,51,0.04)]"
            >
              <span
                className="eng-pulse-emerald h-2 w-2 shrink-0 rounded-full bg-[#10B981]"
                aria-hidden="true"
              />
              <span>{hero.availability}</span>
            </div>

            <p
              data-reveal
              data-reveal-delay="0.06"
              className="mt-8 text-[15px] font-medium text-[#64748B]"
            >
              {hero.eyebrow}
            </p>

            <h1
              data-split
              className="mt-3 font-eng text-[3.25rem] font-semibold leading-[0.95] tracking-[-0.04em] text-[#0A1633] sm:text-7xl lg:text-[5.5rem]"
            >
              {hero.name}
            </h1>

            <p
              data-reveal
              data-reveal-delay="0.14"
              className="mt-6 max-w-2xl font-eng text-2xl font-medium leading-[1.15] tracking-[-0.03em] text-[#0A1633] sm:text-3xl lg:text-[2.1rem] text-balance"
            >
              <Emph text={hero.title} />
            </p>

            <p
              data-reveal
              data-reveal-delay="0.22"
              className="mt-6 max-w-xl text-[17px] leading-relaxed text-[#475569]"
            >
              {hero.summary}
            </p>

            <div
              data-reveal
              data-reveal-delay="0.28"
              className="mt-10 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href={`/ingenieur/${lang}/#projets`}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#2563EB] px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_-6px_rgba(37,99,235,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>{hero.ctaProjects}</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href={`/ingenieur/${lang}/#contact`}
                className="inline-flex items-center gap-2 rounded-full border border-[#E6EBF2] bg-white px-6 py-3.5 text-[15px] font-semibold text-[#0A1633] shadow-[0_1px_2px_rgba(10,22,51,0.04)] transition-colors hover:border-[#0A1633] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>{hero.ctaContact}</span>
              </Link>
            </div>
          </div>

          <div data-reveal data-reveal-delay="0.18" className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-x-2 translate-y-2 rotate-3 rounded-[30px] bg-gradient-to-br from-[#2563EB] to-[#60A5FA] opacity-[0.18]"
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-[#F7F9FC] ring-[6px] ring-white shadow-[0_24px_48px_-24px_rgba(30,58,138,0.28)]">
                {hero.portrait.src ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={asset(hero.portrait.src)}
                    alt={hero.portrait.alt}
                    loading="eager"
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <Camera size={24} className="text-[#2563EB]" aria-hidden="true" />
                    <p className="mt-2 text-sm font-medium text-[#475569]">{hero.portrait.label}</p>
                  </div>
                )}
              </div>

              {badges.map((badge, index) => {
                const Icon = BADGE_ICONS[badge.icon] ?? Sparkles;
                const posClass =
                  index === 0
                    ? "left-3 top-4 sm:-left-6 sm:top-8 eng-float-a"
                    : "bottom-4 right-3 sm:bottom-8 sm:-right-6 eng-float-b";
                return (
                  <div
                    key={`${badge.value}-${badge.label}`}
                    className={`absolute z-10 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-3 rounded-2xl border border-white bg-white/90 px-4 py-3 shadow-[0_16px_36px_-12px_rgba(10,22,51,0.18)] backdrop-blur-md ${posClass}`}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#2563EB]">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-eng text-base font-semibold leading-tight tracking-[-0.02em] text-[#0A1633]">
                        {badge.value}
                      </p>
                      <p className="truncate text-[12px] leading-tight text-[#64748B]">
                        {badge.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div
          data-reveal
          data-reveal-delay="0.32"
          className="mt-20 grid grid-cols-2 gap-y-8 border-t border-[#E6EBF2] pt-10 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-[#E6EBF2]"
        >
          {hero.stats.map((stat) => (
            <div
              key={`${stat.value}-${stat.label}`}
              className="odd:pr-5 even:border-l even:border-[#E6EBF2] even:pl-5 lg:px-8 lg:first:pl-0 lg:last:pr-0 lg:even:border-l-0"
            >
              <p className="font-eng text-4xl font-semibold tracking-[-0.04em] text-[#0A1633] lg:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-[14px] leading-snug text-[#64748B]">{stat.label}</p>
            </div>
          ))}
        </div>

        {orgs.length > 0 ? (
          <div data-reveal data-reveal-delay="0.36" className="mt-16">
            {hero.orgsLabel ? (
              <p className="mb-6 text-center text-[13px] text-[#64748B]">{hero.orgsLabel}</p>
            ) : null}

            <div className="eng-marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
              <div className="eng-marquee-track items-center">
                <ul className="flex shrink-0 items-center gap-8 pr-8">
                  {orgs.map((org) => (
                    <li key={org} className="flex items-center gap-8">
                      <span className="font-eng text-xl font-semibold tracking-[-0.02em] text-[#94A3B8] transition-colors hover:text-[#0A1633] sm:text-2xl">
                        {org}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#CBD5E1]"
                      />
                    </li>
                  ))}
                </ul>

                <ul aria-hidden="true" className="eng-marquee-dup flex shrink-0 items-center gap-8 pr-8">
                  {orgs.map((org) => (
                    <li key={`dup-${org}`} className="flex items-center gap-8">
                      <span className="font-eng text-xl font-semibold tracking-[-0.02em] text-[#94A3B8] transition-colors hover:text-[#0A1633] sm:text-2xl">
                        {org}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#CBD5E1]" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
