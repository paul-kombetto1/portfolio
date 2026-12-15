import Link from "next/link";
import { ArrowDownRight, Download } from "lucide-react";
import type { HomeContent, Lang, ProfileContent } from "@/lib/types";
import { asset } from "@/lib/asset";
import { withLang } from "@/lib/navigation";
import { RoleRotator } from "@/components/home2/RoleRotator";
import { LocalTime } from "@/components/home2/LocalTime";

export function HeroV2({ hero, profile, lang }: { hero: HomeContent["hero"]; profile: ProfileContent; lang: Lang }) {
  const [first, ...rest] = hero.name.split(" ");
  const city = profile.location.split(",")[0];

  return (
    <section id="top" data-scene="0" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* Portrait: full height on the right (desktop), on top (mobile), melting into the dark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[68svh] sm:h-[74svh] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-full lg:w-[52%]"
      >
        <div data-parallax="0.12" className="relative h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(hero.media.src ?? "")}
            alt=""
            className="h-full w-full object-cover object-[50%_18%] [mask-image:linear-gradient(180deg,#000_40%,transparent_97%)] lg:[mask-image:linear-gradient(90deg,transparent_0%,#000_40%)]"
            fetchPriority="high"
          />
          <div className="absolute inset-x-0 bottom-0 hidden h-2/5 bg-gradient-to-t from-paper to-transparent lg:block" />
        </div>
      </div>
      <span className="sr-only">{hero.media.alt}</span>

      <div className="relative mx-auto flex w-full max-w-content flex-1 flex-col justify-end px-6 pb-10 pt-28 sm:px-8 lg:justify-center lg:px-12 lg:pb-16">
        <div className="max-w-3xl">
          <p data-reveal className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400 sm:block">
            <span className="text-signal">{"//"}</span> {hero.eyebrow} <span className="text-signal">•</span> {profile.location}
          </p>

          <h1 className="mt-5 font-display font-extrabold leading-[0.86] tracking-[-0.045em] text-ink-900">
            <span data-split className="block text-[14.5vw] sm:text-[13vw] lg:text-[7.4rem] xl:text-[8rem]">
              {first}
            </span>
            <span data-split data-reveal-delay="0.12" className="block text-[14.5vw] text-ink-400 sm:text-[13vw] lg:text-[7.4rem] xl:text-[8rem]">
              {rest.join(" ")}
            </span>
          </h1>

          <p data-reveal data-reveal-delay="0.35" className="mt-7 text-lg text-ink-700 sm:text-xl">
            {hero.rolePrefix} <RoleRotator roles={hero.roles} />
          </p>
          <p data-reveal data-reveal-delay="0.45" className="mt-3 max-w-xl text-balance text-[15px] leading-relaxed text-ink-500 sm:text-base">
            {hero.headline}
          </p>

          <div data-reveal data-reveal-delay="0.55" className="mt-9 flex flex-wrap gap-3">
            <Link
              href={withLang(lang, "/#work")}
              className="group inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3.5 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5"
            >
              {hero.workLabel}
              <ArrowDownRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </Link>
            <a
              href={asset("/media/documents/cv.pdf")}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-ink-900 backdrop-blur transition-colors hover:border-white/50"
            >
              {hero.resumeLabel}
              <Download size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="relative mx-auto flex w-full max-w-content items-center justify-between border-t border-white/[0.07] px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-400 sm:px-8 lg:px-12">
        <LocalTime city={city} />
        <span className="hidden sm:inline">{hero.signature}</span>
        <span className="hidden items-center gap-3 sm:inline-flex">
          {hero.scrollCue}
          <span className="relative h-px w-10 overflow-hidden bg-white/15">
            <span className="absolute inset-y-0 left-0 w-1/2 animate-[marquee_1.6s_linear_infinite] bg-signal" />
          </span>
        </span>
      </div>
    </section>
  );
}
