import Link from "next/link";
import type { PersoDictionary, PersoSide } from "@/lib/personnel-types";
import { asset } from "@/lib/asset";
import { getOrbitMedia } from "@/lib/creatif-content";
import { SectionHead } from "./Accent";

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function SideCard({ side, index }: { side: PersoSide; index: number }) {
  const thumbs = side.key === "creative" ? getOrbitMedia(6) : [];
  return (
    <article className="pp-side" data-reveal data-reveal-delay={String(index * 0.12)}>
      {side.photo ? (
        <figure className="relative">
          <div className="pp-side-media">
            <img src={asset(side.photo.src)} alt={side.photo.alt} loading="lazy" decoding="async" />
          </div>
          {side.photo.caption && (
            <figcaption className="pp-pill absolute bottom-3 left-3 !border-white/20 !bg-[#060d1f]/80 !text-white backdrop-blur">{side.photo.caption}</figcaption>
          )}
        </figure>
      ) : (
        <div className="pp-side-media" aria-hidden="true">
          <div className="pp-strip h-full content-center">
            {thumbs.map((m) => (
              <img key={m.id} src={asset(m.thumb)} alt="" loading="lazy" decoding="async" />
            ))}
          </div>
        </div>
      )}
      <div className="flex flex-1 flex-col p-6 md:p-9">
        <p className="pp-eyebrow">{side.eyebrow}</p>
        <h3 className="pp-h2 mt-3 !text-[clamp(1.75rem,3vw,2.5rem)]">{side.title}</h3>
        <p className="mt-4 leading-relaxed">{side.text}</p>
        <ul className="mt-6 space-y-3">
          {side.points.map((pt) => (
            <li key={pt} className="flex gap-3 text-[0.95rem] leading-relaxed">
              <span className="pp-check" aria-hidden="true">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12l5 5 9-10" />
                </svg>
              </span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
        <dl className={`mt-8 grid gap-x-3 gap-y-5 border-t border-[var(--pp-line)] pt-6 ${side.stats.length === 4 ? "grid-cols-2" : "grid-cols-3"}`}>
          {side.stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="pp-num block text-[1.45rem] sm:text-[1.9rem]">{s.value}</span>
                <span className="mt-2 block text-[0.78rem] leading-snug sm:text-[0.85rem]">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto pt-8">
          <Link href={side.href} className="pp-btn pp-btn-primary w-full sm:w-auto">
            {side.cta}
            <Arrow />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function PersoSides({ sides }: { sides: PersoDictionary["sides"] }) {
  return (
    <section id="sides" className="pp-section pp-dark pp-grid">
      <div className="pp-wrap">
        <SectionHead eyebrow={sides.eyebrow} title={sides.title} intro={sides.intro} />
        <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {sides.items.map((side, i) => (
            <SideCard key={side.key} side={side} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
