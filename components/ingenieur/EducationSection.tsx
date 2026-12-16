import type { EngDictionary } from "@/lib/eng-types";
import { SectionHead } from "./SectionHead";
import { MediaFrame } from "./MediaFrame";
import { CornerBrackets } from "./CornerBrackets";

interface EducationSectionProps {
  education: EngDictionary["education"];
  placeholderText: string;
}

export function EducationSection({ education, placeholderText }: EducationSectionProps) {
  const { degree, certsTitle, certs } = education;

  return (
    <section id="formation" data-scene="1" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-content px-4 sm:px-8 lg:px-12">
        <SectionHead num="04" label={education.label} title={education.title} />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div data-reveal className="glass relative p-6 sm:p-8 lg:col-span-7">
            <CornerBrackets tone="iot" size="md" />

            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
              <span className="text-signal">{degree.period}</span>
              <span className="text-ink-400">DEG-01</span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.03em] text-ink-900 sm:text-3xl">
              {degree.title}
            </h3>
            <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.1em] text-ink-400">{degree.school}</p>

            <ul className="mt-5 space-y-2 text-sm text-ink-700 sm:text-base">
              {degree.details.map((detail) => (
                <li key={detail} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal" aria-hidden="true" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-400">
                {degree.coursesTitle}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {degree.courses.map((course) => (
                  <li
                    key={course}
                    className="border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-ink-700"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <MediaFrame
                media={degree.media}
                ratio="16/9"
                color="iot"
                placeholderText={placeholderText}
                figCode="EDU-01"
              />
            </div>
          </div>

          <div data-reveal data-reveal-delay="0.1" className="glass relative flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <CornerBrackets tone="neutral" size="sm" />

            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-400">
                <span>{certsTitle}</span>
                <span className="text-signal">{String(certs.length).padStart(2, "0")} CERT</span>
              </div>

              <ol className="mt-4 divide-y divide-white/[0.08]">
                {certs.map((cert, idx) => (
                  <li key={`${cert.title}-${cert.year}`} className="py-4 first:pt-2 last:pb-0">
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
                      <span className="text-signal">CERT-0{idx + 1}</span>
                      <span className="text-ink-400">{cert.year}</span>
                    </div>
                    <h4 className="mt-1.5 font-display text-base font-semibold leading-snug text-ink-900 sm:text-lg">
                      {cert.title}
                    </h4>
                    <p className="mt-1 font-mono text-xs text-ink-500">{cert.issuer}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
