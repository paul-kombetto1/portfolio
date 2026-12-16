import { Award } from "lucide-react";
import type { EngDictionary } from "@/lib/eng-types";
import { SectionHead } from "./SectionHead";
import { MediaFrame } from "./MediaFrame";
import { CornerBrackets } from "./CornerBrackets";

interface EducationSectionProps {
  education: EngDictionary["education"];
  placeholderText: string;
}

export function EducationSection({ education, placeholderText }: EducationSectionProps) {
  const { degree, certsTitle, certs, programsTitle, programs } = education;

  return (
    <section id="formation" data-scene="1" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-content px-4 sm:px-8 lg:px-12">
        <SectionHead num="04" label={education.label} title={education.title} />

        <div className="grid grid-cols-1 gap-8">
          <div
            data-reveal
            className="relative border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(30,64,175,0.15)] sm:p-8 lg:grid lg:grid-cols-2 lg:gap-10"
          >
            <CornerBrackets tone="iot" size="md" />
            <div className="lg:col-start-1 lg:row-start-1">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
                <span className="font-medium text-[#2563EB]">{degree.period}</span>
                <span className="text-[#64748B]">DEG-01</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.03em] text-[#0B1B3F] sm:text-3xl">
                {degree.title}
              </h3>
              <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[#64748B]">{degree.school}</p>

              <ul className="mt-5 space-y-2 text-sm text-[#334155] sm:text-base">
                {degree.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#2563EB]" aria-hidden="true" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#64748B]">
                  {degree.coursesTitle}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {degree.courses.map((course) => (
                    <li
                      key={course}
                      className="border border-[#E2E8F0] bg-[#F5F8FF] px-2.5 py-1 text-xs font-medium text-[#334155]"
                    >
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 lg:col-start-2 lg:row-start-1 lg:mt-0 lg:self-center">
              <MediaFrame
                media={degree.media}
                ratio="16/9"
                color="iot"
                placeholderText={placeholderText}
                figCode="EDU-01"
              />
            </div>
          </div>
        </div>

        {programs.length > 0 || certs.length > 0 ? (
          <div className="mt-12">
            <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-[#64748B]">
              <span className="text-[#2563EB]" aria-hidden="true">
                {"// "}
              </span>
              {programsTitle}
            </h3>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {programs.map((program, idx) => {
                const isCert = program.kind === "certification";
                const spanLastOnMd = certs.length === 0 && programs.length % 2 === 1 && idx === programs.length - 1;

                return (
                  <div
                    key={`${program.code}-${program.title}`}
                    data-reveal
                    data-reveal-delay={idx % 3 === 1 ? "0.1" : idx % 3 === 2 ? "0.2" : undefined}
                    className={`relative flex flex-col justify-between border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(30,64,175,0.15)] sm:p-8 ${
                      spanLastOnMd ? "md:col-span-2 lg:col-span-1" : ""
                    }`}
                  >
                    <CornerBrackets tone={isCert ? "iot" : "ai"} size="md" />

                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
                        <span className="font-medium text-[#2563EB]">{program.period}</span>
                        <div className="flex items-center gap-2">
                          {isCert ? (
                            <span className="border border-[#0284C7]/35 bg-[#E0F2FE] px-2 py-0.5 font-medium text-[#0369A1]">
                              CERTIFICATION
                            </span>
                          ) : null}
                          <span className="text-[#64748B]">{program.code}</span>
                        </div>
                      </div>

                      {program.media ? (
                        <div className="mt-4">
                          <MediaFrame
                            media={program.media}
                            ratio="16/9"
                            color={isCert ? "iot" : "ai"}
                            placeholderText={placeholderText}
                            figCode={program.code}
                          />
                        </div>
                      ) : null}

                      <h4 className="mt-4 font-display text-xl font-bold tracking-[-0.03em] text-[#0B1B3F] sm:text-2xl">
                        {program.title}
                      </h4>
                      <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[#64748B]">
                        {program.org}
                      </p>

                      {program.format ? (
                        <div className="mt-3">
                          <span className="inline-block border border-[#2563EB]/30 bg-[#DBEAFE] px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#1D4ED8]">
                            {program.format}
                          </span>
                        </div>
                      ) : null}

                      <ul className="mt-5 space-y-2 text-sm text-[#334155] sm:text-base">
                        {program.points.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#2563EB]" aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {program.highlight ? (
                      <div className="mt-6 flex items-start gap-2.5 border-l-2 border-[#2563EB] bg-[#F5F8FF] p-3.5 text-sm leading-relaxed text-[#334155]">
                        <Award size={16} className="mt-0.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                        <span className="font-medium text-[#0B1B3F]">{program.highlight}</span>
                      </div>
                    ) : null}
                  </div>
                );
              })}

              {certs.length > 0 ? (
                <div
                  data-reveal
                  data-reveal-delay="0.2"
                  className="relative flex flex-col justify-start border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(30,64,175,0.15)] sm:p-8 md:col-span-2 lg:col-span-1"
                >
                  <CornerBrackets tone="neutral" size="sm" />

                  <div>
                    <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#64748B]">
                      <span>{certsTitle}</span>
                      <span className="font-medium text-[#2563EB]">
                        {String(certs.length).padStart(2, "0")} CERT
                      </span>
                    </div>

                    <ol className="mt-4 divide-y divide-[#E2E8F0]">
                      {certs.map((cert, idx) => (
                        <li key={`${cert.title}-${cert.year}`} className="py-4 first:pt-2 last:pb-0">
                          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
                            <span className="font-medium text-[#2563EB]">CERT-0{idx + 1}</span>
                            <span className="text-[#64748B]">{cert.year}</span>
                          </div>
                          <h4 className="mt-1.5 font-display text-base font-semibold leading-snug text-[#0B1B3F] sm:text-lg">
                            {cert.title}
                          </h4>
                          <p className="mt-1 font-mono text-xs text-[#64748B]">{cert.issuer}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
