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
    <section id="contact" data-scene="4" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-content px-4 sm:px-8 lg:px-12">
        <SectionHead num="06" label={contact.label} title={contact.title} intro={contact.text} />

        <div data-reveal className="glass relative p-6 sm:p-10">
          <CornerBrackets tone="iot" size="md" />

          <div className="border-b border-white/10 pb-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">
              {contact.emailLabel}
            </p>
            <a
              href={`mailto:${contact.email}`}
              className="group mt-3 inline-flex max-w-full items-center gap-3 font-display text-xl font-bold tracking-[-0.03em] text-ink-900 transition-colors hover:text-signal sm:text-3xl lg:text-4xl"
            >
              <Mail size={26} className="shrink-0 text-signal" aria-hidden="true" />
              <span className="break-all sm:break-normal">{contact.email}</span>
              <ArrowUpRight
                size={22}
                className="shrink-0 text-ink-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border border-white/[0.08] bg-white/[0.02] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-400">
                {contact.linkedinLabel}
              </p>
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-900 transition-colors hover:text-signal"
              >
                <span>paul-kombetto</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="border border-white/[0.08] bg-white/[0.02] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-400">
                {contact.locationLabel}
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-900">
                <MapPin size={14} className="shrink-0 text-signal" aria-hidden="true" />
                <span>{contact.location}</span>
              </p>
            </div>

            <div className="border border-white/[0.08] bg-white/[0.02] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-400">
                {contact.languagesLabel}
              </p>
              <p className="mt-2 inline-flex items-start gap-1.5 text-sm font-medium text-ink-700">
                <Globe size={14} className="mt-0.5 shrink-0 text-signal" aria-hidden="true" />
                <span>{contact.languages}</span>
              </p>
            </div>

            <div className="flex items-stretch">
              <a
                href={asset("/media/documents/cv.pdf")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 bg-signal px-5 py-4 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5"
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
