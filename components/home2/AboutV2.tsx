import type { AboutContent, Media } from "@/lib/types";
import { asset } from "@/lib/asset";
import { SectionLabel } from "@/components/home2/SectionLabel";

export function AboutV2({ about, portrait }: { about: AboutContent; portrait: Media }) {
  return (
    <section id="about" data-scene="1" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
        <SectionLabel index="01" label={about.label} />

        <p
          data-scrub
          className="mt-12 max-w-5xl text-balance font-display text-[1.65rem] font-semibold leading-[1.22] tracking-[-0.02em] text-ink-900 sm:text-4xl lg:text-[2.9rem]"
        >
          {about.statement} <span className="text-gradient">{about.statementAccent}</span>
        </p>

        <div className="mt-16 grid gap-6 lg:grid-cols-[0.85fr,1.15fr] lg:gap-8">
          <figure data-reveal className="glass group relative overflow-hidden rounded-3xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(portrait.src ?? "")}
              alt={portrait.alt}
              loading="lazy"
              className="aspect-[4/5] h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-black/85 to-transparent px-5 pb-4 pt-16 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-600">
              <span>{about.portraitCaption[0]}</span>
              <span>{about.portraitCaption[1]}</span>
            </figcaption>
          </figure>

          <div className="flex flex-col gap-6">
            <dl className="grid grid-cols-2 overflow-hidden rounded-3xl border border-white/[0.08]">
              {about.stats.map((s, i) => (
                <div
                  key={s.label}
                  data-reveal
                  data-reveal-delay={String(i * 0.08)}
                  className="bg-white/[0.025] p-5 backdrop-blur-md sm:p-7"
                  style={{
                    borderRight: i % 2 === 0 ? "1px solid rgba(255,255,255,0.08)" : undefined,
                    borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.08)" : undefined,
                  }}
                >
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span data-count={/^\d{1,3}([ ,]\d{3})+$/.test(s.value) ? s.value.replace(/\D/g, "") : s.value} data-count-group={/^\d{1,3}([ ,]\d{3})+$/.test(s.value) ? s.value.replace(/\d/g, "")[0] : undefined} className="block font-display text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl">
                      {s.value}
                    </span>
                    <span className="mt-2 block text-[13px] leading-snug text-ink-400 sm:text-sm">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <div data-reveal className="glass flex-1 rounded-3xl p-6 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">{about.skillsTitle}</p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {about.skills.map((g) => (
                  <div key={g.group}>
                    <p className="flex items-center gap-2 font-display text-[15px] font-semibold text-ink-900">
                      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-signal to-blue-500" />
                      {g.group}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {g.items.map((it) => (
                        <li key={it} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-ink-600">
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
