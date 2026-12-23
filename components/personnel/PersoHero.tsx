import type { PersoDictionary } from "@/lib/personnel-types";
import { asset } from "@/lib/asset";
import { Accent } from "./Accent";

export function PersoHero({ hero }: { hero: PersoDictionary["hero"] }) {
  return (
    <section id="top" className="pp-hero" aria-labelledby="pp-hero-title">
      <div className="pp-hero-bg" aria-hidden="true" />
      <div className="pp-wrap relative grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
        <div className="order-2 lg:order-1">
          <p className="pp-eyebrow" data-reveal>
            {hero.eyebrow}
          </p>
          <p className="pp-brand mt-5 text-lg" data-reveal data-reveal-delay="0.05">
            {hero.name}
          </p>
          <h1 id="pp-hero-title" className="pp-h1 mt-3" data-reveal data-reveal-delay="0.1">
            <Accent text={hero.title} underline />
          </h1>
          <p className="pp-lede mt-5 max-w-xl" data-reveal data-reveal-delay="0.2">
            {hero.intro}
          </p>
          <div className="mt-7 flex flex-wrap gap-3" data-reveal data-reveal-delay="0.3">
            <a href="#story" className="pp-btn pp-btn-primary">
              {hero.ctaStory}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </a>
            <a href="#contact" className="pp-btn pp-btn-ghost">
              {hero.ctaContact}
            </a>
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[#E3E9F5] pt-6 sm:grid-cols-4" data-reveal data-reveal-delay="0.4">
            {hero.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="pp-num block text-[1.9rem] text-[#2554E8] md:text-[2.2rem]">{s.value}</span>
                  <span className="mt-2 block text-[0.82rem] leading-snug">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="order-1 lg:order-2" data-reveal>
          <div className="pp-portrait-stage max-w-[22rem] sm:max-w-[26rem] lg:max-w-[30rem]" data-parallax="-0.06">
            <div className="pp-portrait-ring" aria-hidden="true" />
            <div className="pp-portrait-circle" aria-hidden="true" />
            <img
              src={asset(hero.portrait.src)}
              alt={hero.portrait.alt}
              className="pp-portrait-img"
              fetchPriority="high"
              decoding="async"
            />
            <span className="pp-hero-badge left-0 top-[18%] hidden sm:inline-flex" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#E8B04B]" />
              {hero.tags[0]}
            </span>
            <span className="pp-hero-badge bottom-[14%] right-0 hidden sm:inline-flex" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#2554E8]" />
              {hero.tags[1]}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
