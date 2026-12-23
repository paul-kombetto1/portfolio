import type { PersoDictionary } from "@/lib/personnel-types";
import { asset } from "@/lib/asset";
import { Accent } from "./Accent";

function Corners() {
  const c = "absolute h-7 w-7 border-[#5B8BFF]";
  return (
    <div className="pointer-events-none absolute -inset-3 sm:-inset-5" aria-hidden="true">
      <span className={`${c} left-0 top-0 rounded-tl-lg border-l-2 border-t-2`} />
      <span className={`${c} right-0 top-0 rounded-tr-lg border-r-2 border-t-2`} />
      <span className={`${c} bottom-0 left-0 rounded-bl-lg border-b-2 border-l-2`} />
      <span className={`${c} bottom-0 right-0 rounded-br-lg border-b-2 border-r-2`} />
    </div>
  );
}

const TIMING = [
  { delay: 0.9, dur: 0.8 },
  { delay: 1.9, dur: 1.0 },
];

/** Small terminal window on the portrait: the two sides type themselves in on load. */
function Terminal({ sides }: { sides: [string, string] }) {
  return (
    <div className="pp-term" aria-label={sides.join(" · ")} role="img">
      <div className="pp-term-bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      {sides.map((text, i) => (
        <p key={text} className="pp-term-line" aria-hidden="true">
          <span className="pp-term-prompt">{`0${i + 1} >`}</span>
          <span
            className={`pp-term-type${i === sides.length - 1 ? " is-last" : ""}`}
            style={
              {
                "--pp-n": Array.from(text).length,
                "--pp-dur": `${TIMING[i].dur}s`,
                "--pp-delay": `${TIMING[i].delay}s`,
              } as React.CSSProperties
            }
          >
            {text}
          </span>
        </p>
      ))}
    </div>
  );
}

export function PersoHero({ hero, sides }: { hero: PersoDictionary["hero"]; sides: [string, string] }) {
  return (
    <section id="top" className="pp-hero pp-dark pp-grid" aria-labelledby="pp-hero-title">
      <div className="pp-hero-glow" aria-hidden="true" />
      <div className="pp-wrap relative grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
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
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--pp-line)] bg-[var(--pp-line)] sm:grid-cols-4" data-reveal data-reveal-delay="0.4">
            {hero.stats.map((s) => (
              <div key={s.label} className="bg-[#081129] px-4 py-4">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="pp-num block text-[1.9rem] md:text-[2.2rem]">{s.value}</span>
                  <span className="pp-mono mt-2 block text-[0.72rem] uppercase leading-snug tracking-[0.06em] text-[var(--pp-deep)]">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="order-1 lg:order-2" data-reveal>
          <div className="pp-portrait-stage max-w-[20rem] sm:max-w-[26rem] lg:max-w-[30rem]" data-parallax="-0.06">
            <Corners />
            <div className="pp-portrait-ring" aria-hidden="true" />
            <div className="pp-portrait-circle" aria-hidden="true" />
            <img
              src={asset(hero.portrait.src)}
              alt={hero.portrait.alt}
              className="pp-portrait-img"
              fetchPriority="high"
              decoding="async"
            />
            <Terminal sides={sides} />
          </div>
        </div>
      </div>
    </section>
  );
}
