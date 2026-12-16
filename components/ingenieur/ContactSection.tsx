import { ArrowUpRight, Download, Globe, Mail, MapPin } from "lucide-react";
import type { EngDictionary } from "@/lib/eng-types";
import { asset } from "@/lib/asset";
import { SectionHead } from "./SectionHead";
import { CornerBrackets } from "./CornerBrackets";

interface ContactSectionProps {
  contact: EngDictionary["contact"];
}

export function ContactSection({ contact }: ContactSectionProps) {
  return (
    <section
      id="contact"
      data-scene="4"
      className="relative bg-gradient-to-br from-[#0B2A6F] via-[#1E40AF] to-[#2563EB] py-24 text-white sm:py-32"
    >
      <div aria-hidden="true" className="eng-grid-overlay-dark pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-content px-4 sm:px-8 lg:px-12">
        <SectionHead num="06" label={contact.label} title={contact.title} intro={contact.text} inverted />

        <div data-reveal className="relative border border-white/20 bg-white/10 p-6 backdrop-blur-sm sm:p-10">
          <CornerBrackets tone="iot" size="md" inverted />

          <div className="border-b border-white/20 pb-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#93C5FD]">
              {contact.emailLabel}
            </p>
            <a
              href={`mailto:${contact.email}`}
              className="group mt-3 inline-flex max-w-full items-center gap-3 font-display text-xl font-bold tracking-[-0.03em] text-white transition-colors hover:text-[#93C5FD] sm:text-3xl lg:text-4xl"
            >
              <Mail size={26} className="shrink-0 text-[#93C5FD]" aria-hidden="true" />
              <span className="break-all sm:break-normal">{contact.email}</span>
              <ArrowUpRight
                size={22}
                className="shrink-0 text-white/75 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#93C5FD]"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border border-white/20 bg-white/10 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#93C5FD]">
                {contact.linkedinLabel}
              </p>
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[#93C5FD]"
              >
                <span>paul-kombetto</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="border border-white/20 bg-white/10 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#93C5FD]">
                {contact.locationLabel}
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                <MapPin size={14} className="shrink-0 text-[#93C5FD]" aria-hidden="true" />
                <span>{contact.location}</span>
              </p>
            </div>

            <div className="border border-white/20 bg-white/10 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#93C5FD]">
                {contact.languagesLabel}
              </p>
              <p className="mt-2 inline-flex items-start gap-1.5 text-sm font-medium text-white/95">
                <Globe size={14} className="mt-0.5 shrink-0 text-[#93C5FD]" aria-hidden="true" />
                <span>{contact.languages}</span>
              </p>
            </div>

            <div className="flex items-stretch">
              <a
                href={asset("/media/documents/cv.pdf")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 bg-white px-5 py-4 text-sm font-semibold text-[#0B2A6F] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#EFF6FF]"
              >
                <span>{contact.cvLabel}</span>
                <Download size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
