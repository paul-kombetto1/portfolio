import type { PersoDictionary } from "@/lib/personnel-types";
import { asset } from "@/lib/asset";
import { SectionHead } from "./Accent";

export function PersoStory({ story }: { story: PersoDictionary["story"] }) {
  return (
    <section id="story" className="pp-section pp-paper">
      <div className="pp-wrap">
        <SectionHead eyebrow={story.eyebrow} title={story.title} />
        <div className="mt-14 grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <figure className="relative mx-auto w-full max-w-md lg:sticky lg:top-24" data-reveal>
            <div className="pp-photo aspect-[4/5]">
              <img src={asset(story.photo.src)} alt={story.photo.alt} loading="lazy" decoding="async" />
            </div>
            <blockquote className="pp-quote-card">
              <span className="pp-quote-mark" aria-hidden="true">
                “
              </span>
              {story.quote}
            </blockquote>
          </figure>
          <div className="space-y-6">
            {story.paragraphs.map((p, i) => (
              <p
                key={i}
                data-reveal
                className={i === 0 ? "pp-display text-[1.35rem] font-semibold leading-[1.5] tracking-[-0.01em] md:text-[1.6rem]" : "pp-lede"}
              >
                {p}
              </p>
            ))}
          </div>
        </div>
        <dl className="mt-20 grid gap-4 sm:grid-cols-3">
          {story.facts.map((f, i) => (
            <div key={f.label} className="pp-card p-7" data-reveal data-reveal-delay={String(i * 0.08)}>
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="pp-num block text-[2.75rem] md:text-[3.5rem]">{f.value}</span>
                <span className="mt-3 block text-[0.95rem] font-medium">{f.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
