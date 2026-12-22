"use client";

import { ArrowUp, ArrowUpRight, Mail, Phone } from "lucide-react";
import type { CreaDictionary } from "@/lib/creatif-types";

type CreaContactProps = {
  contact: CreaDictionary["contact"];
};

export function CreaContact({ contact }: CreaContactProps) {
  const telHref = `tel:${contact.phone.replace(/\s+/g, "")}`;
  const atIndex = contact.email.indexOf("@");
  const emailLocal = atIndex >= 0 ? contact.email.slice(0, atIndex + 1) : contact.email;
  const emailDomain = atIndex >= 0 ? contact.email.slice(atIndex + 1) : "";

  return (
    <section
      id="contact"
      data-cursor-theme="inverse"
      className="crea-grid-blue relative overflow-hidden bg-[#2563EB] text-white"
    >
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-20 sm:px-8 sm:pt-28">
        <span className="crea-mono mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#DBEAFE]">
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
          {contact.eyebrow}
        </span>

        <h2
          className="crea-display max-w-4xl font-extrabold leading-[1.03] text-white"
          style={{ fontSize: "clamp(2.2rem, 5.4vw, 4.7rem)" }}
        >
          {contact.title}
        </h2>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#DBEAFE] sm:text-lg">
          {contact.text}
        </p>

        {/* Giant animated-underline email link (single line on desktop, breaks only after @ on mobile) */}
        <div className="mt-10 sm:mt-14">
          <a
            href={`mailto:${contact.email}`}
            className="crea-email-link crea-display max-w-full font-extrabold leading-[1.12] text-white lg:whitespace-nowrap"
            style={{ fontSize: "clamp(1.35rem, 3.05vw, 2.85rem)" }}
          >
            <span className="whitespace-nowrap">{emailLocal}</span>
            {emailDomain ? (
              <>
                <wbr />
                <span className="whitespace-nowrap">{emailDomain}</span>
              </>
            ) : null}
          </a>
        </div>

        {/* Direct actions row */}
        <div className="mt-10 flex flex-wrap items-center gap-3.5 sm:mt-12">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#2563EB] shadow-lg shadow-[#1D4ED8]/35 transition-transform hover:-translate-y-0.5 hover:bg-[#EFF6FF]"
          >
            <Mail className="h-4 w-4" />
            <span>{contact.ctaEmail}</span>
          </a>

          <a
            href={telHref}
            className="crea-mono inline-flex items-center gap-2.5 rounded-full border border-white/35 bg-white/10 px-5 py-3.5 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:text-sm"
          >
            <Phone className="h-4 w-4" />
            <span>{contact.phone}</span>
          </a>

          <a
            href={contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            <span>{contact.linkedinLabel}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Autonomous footer (no links outside /creatif/) */}
        <footer className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/20 pt-7 sm:mt-20 sm:flex-row sm:items-center">
          <p className="crea-mono text-xs text-[#DBEAFE]">{contact.footer}</p>
          <a
            href="#top"
            aria-label="Top"
            className="crea-mono inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-[#2563EB]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </footer>
      </div>
    </section>
  );
}
