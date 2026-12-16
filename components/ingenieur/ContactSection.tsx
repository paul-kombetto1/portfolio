import { ArrowUpRight, Globe, MapPin } from "lucide-react";
import type { EngDictionary } from "@/lib/eng-types";
import { Emph } from "./Emph";
import { CopyEmailButton } from "./CopyEmailButton";

interface ContactSectionProps {
  contact: EngDictionary["contact"];
}

export function ContactSection({ contact }: ContactSectionProps) {
  return (
    <section id="contact" data-scene="4" className="bg-[#F4F7FC] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,#1E3A8A_0%,#2563EB_55%,#3B82F6_100%)] p-8 text-white shadow-[0_24px_64px_-24px_rgba(30,58,138,0.45)] sm:p-12 lg:p-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(45% 45% at 88% 12%, rgba(255, 255, 255, 0.18) 0%, transparent 70%), radial-gradient(35% 40% at 10% 90%, rgba(191, 219, 254, 0.16) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10">
            <div
              data-reveal
              className="inline-flex items-center gap-3 text-sm font-medium text-white/80"
            >
              <span className="h-px w-6 bg-white/60" aria-hidden="true" />
              <span>06 · {contact.label}</span>
            </div>

            <h2
              data-split
              className="mt-5 max-w-3xl font-eng text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl text-balance"
            >
              <Emph text={contact.title} emClassName="text-[#BFDBFE]" />
            </h2>

            <p
              data-reveal
              data-reveal-delay="0.1"
              className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/80"
            >
              {contact.text}
            </p>

            <div data-reveal data-reveal-delay="0.15" className="mt-10 border-b border-white/15 pb-10">
              <p className="text-xs font-medium text-white/70">{contact.emailLabel}</p>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all font-eng text-2xl font-semibold tracking-[-0.03em] text-white underline-offset-8 transition-colors hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:break-normal sm:text-4xl"
                >
                  {contact.email}
                </a>
                <CopyEmailButton
                  email={contact.email}
                  copyLabel={contact.copyLabel}
                  copiedLabel={contact.copiedLabel}
                />
              </div>
            </div>

            <div
              data-reveal
              data-reveal-delay="0.2"
              className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <p className="text-xs font-medium text-white/70">{contact.linkedinLabel}</p>
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-2 inline-flex items-center gap-1.5 text-[15px] font-semibold text-white transition-colors hover:text-[#BFDBFE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>paul-kombetto</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <p className="text-xs font-medium text-white/70">{contact.locationLabel}</p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-[15px] font-semibold text-white">
                  <MapPin size={15} className="shrink-0 text-[#BFDBFE]" aria-hidden="true" />
                  <span>{contact.location}</span>
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <p className="text-xs font-medium text-white/70">{contact.languagesLabel}</p>
                <p className="mt-2 inline-flex items-start gap-1.5 text-[15px] font-medium text-white/95">
                  <Globe size={15} className="mt-1 shrink-0 text-[#BFDBFE]" aria-hidden="true" />
                  <span>{contact.languages}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
