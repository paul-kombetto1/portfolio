import { Award } from "lucide-react";
import type { EngDictionary } from "@/lib/eng-types";
import { SectionHead } from "./SectionHead";
import { MediaFrame } from "./MediaFrame";

interface EducationSectionProps {
  education: EngDictionary["education"];
  placeholderText: string;
}

export function EducationSection({ education, placeholderText }: EducationSectionProps) {
  const { degree, certsTitle, certs, programsTitle, programs } = education;

  return (
    <section id="formation" data-scene="1" className="relative bg-[#E9EFF8] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <SectionHead num="04" label={education.label} title={education.title} />

        <div
          data-reveal
          className="rounded-3xl border border-[#E6EBF2] bg-white p-8 shadow-[0_1px_2px_rgba(10,22,51,0.04)] sm:p-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12"
        >
          <div>
            <p className="font-mono text-xs text-[#2563EB]">{degree.period}</p>

            <h3 className="mt-3 font-eng text-2xl font-semibold tracking-[-0.035em] text-[#0A1633] sm:text-3xl">
              {degree.title}
            </h3>
            <p className="mt-1.5 text-[15px] font-medium text-[#64748B]">{degree.school}</p>

            <ul className="mt-6 space-y-2.5 text-[16px] leading-relaxed text-[#475569]">
              {degree.details.map((detail) => (
                <li key={detail} className="flex items-start gap-3">
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <p className="text-xs font-medium text-[#64748B]">{degree.coursesTitle}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {degree.courses.map((course) => (
                  <li
                    key={course}
                    className="rounded-full bg-[#F1F5F9] px-3 py-1 font-sans text-[13px] text-[#475569]"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 lg:mt-0">
            <MediaFrame
              media={degree.media}
              ratio="16/9"
              placeholderText={placeholderText}
              showCaption={Boolean(degree.media.credit)}
            />
          </div>
        </div>

        {programs.length > 0 || certs.length > 0 ? (
          <div className="mt-14">
            <h3 className="mb-6 font-eng text-xl font-semibold tracking-[-0.025em] text-[#0A1633]">
              {programsTitle}
            </h3>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {programs.map((program, idx) => {
                const isCert = program.kind === "certification";
                const spanLastOnMd =
                  certs.length === 0 && programs.length % 2 === 1 && idx === programs.length - 1;

                return (
                  <div
                    key={`${program.code}-${program.title}`}
                    data-reveal
                    data-reveal-delay={idx % 3 === 1 ? "0.08" : idx % 3 === 2 ? "0.16" : undefined}
                    className={`flex flex-col justify-between rounded-3xl border border-[#E6EBF2] bg-white p-7 shadow-[0_1px_2px_rgba(10,22,51,0.04)] transition-all duration-300 hover:border-[#D5DEEA] hover:shadow-[0_24px_48px_-24px_rgba(30,58,138,0.25)] ${spanLastOnMd ? "md:col-span-2 lg:col-span-1" : ""
                      }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs text-[#64748B]">{program.period}</span>
                        <div className="flex items-center gap-2">
                          {isCert ? (
                            <span className="rounded-full bg-[#EEF4FF] px-2.5 py-0.5 text-xs font-medium text-[#2563EB]">
                              {certsTitle}
                            </span>
                          ) : null}
                          <span className="font-mono text-[11px] text-[#94A3B8]">{program.code}</span>
                        </div>
                      </div>

                      {program.media ? (
                        <div className="mt-5">
                          <MediaFrame
                            media={program.media}
                            ratio="16/9"
                            placeholderText={placeholderText}
                            showCaption={false}
                          />
                        </div>
                      ) : null}

                      <h4 className="mt-5 font-eng text-xl font-semibold leading-snug tracking-[-0.025em] text-[#0A1633]">
                        {program.title}
                      </h4>
                      <p className="mt-1.5 text-[14px] font-medium text-[#2563EB]">{program.org}</p>

                      {program.format ? (
                        <div className="mt-3">
                          <span className="inline-block rounded-full border border-[#E6EBF2] bg-[#F7F9FC] px-3 py-1 text-xs text-[#475569]">
                            {program.format}
                          </span>
                        </div>
                      ) : null}

                      <ul className="mt-5 space-y-2 text-[15px] leading-relaxed text-[#475569]">
                        {program.points.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {program.highlight ? (
                      <div className="mt-6 flex items-start gap-2.5 rounded-2xl bg-[#EEF4FF] p-4 text-sm font-medium leading-relaxed text-[#1E3A8A]">
                        <Award size={16} className="mt-0.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                        <span>{program.highlight}</span>
                      </div>
                    ) : null}
                  </div>
                );
              })}

              {certs.length > 0 ? (
                <div
                  data-reveal
                  data-reveal-delay="0.16"
                  className="flex flex-col justify-start rounded-3xl border border-[#E6EBF2] bg-white p-7 shadow-[0_1px_2px_rgba(10,22,51,0.04)] md:col-span-2 lg:col-span-1"
                >
                  <div className="flex items-center justify-between border-b border-[#E6EBF2] pb-3">
                    <span className="font-eng text-base font-semibold text-[#0A1633]">
                      {certsTitle}
                    </span>
                    <span className="font-mono text-xs text-[#94A3B8]">
                      {String(certs.length).padStart(2, "0")}
                    </span>
                  </div>

                  <ol className="mt-4 divide-y divide-[#E6EBF2]">
                    {certs.map((cert) => (
                      <li key={`${cert.title}-${cert.year}`} className="py-4 first:pt-2 last:pb-0">
                        <span className="font-mono text-xs text-[#2563EB]">{cert.year}</span>
                        <h4 className="mt-1 font-eng text-base font-semibold leading-snug text-[#0A1633]">
                          {cert.title}
                        </h4>
                        <p className="mt-1 text-xs text-[#64748B]">{cert.issuer}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
