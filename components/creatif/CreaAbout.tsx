"use client";

import type { CreaDictionary } from "@/lib/creatif-types";
import type { CreaMedia } from "@/content/creatif/media";
import { asset } from "@/lib/asset";

type CreaAboutProps = {
  about: CreaDictionary["about"];
  portraitAlt: string;
  portraitMedia?: CreaMedia;
};

export function CreaAbout({ about, portraitAlt, portraitMedia }: CreaAboutProps) {
  const portraitSrc = asset(portraitMedia?.thumb ?? "/media/creatif/portrait-700.webp");

  return (
    <section
      id="about"
      className="relative border-t border-[#E2E8F0] bg-[#EFF6FF]/45 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait frame with subtle electric-blue reflection */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[2.5rem] bg-gradient-to-tr from-[#2563EB]/20 via-[#DBEAFE]/50 to-transparent blur-xl"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-[#BFDBFE] bg-gradient-to-b from-white via-[#EFF6FF]/60 to-[#DBEAFE]/65 p-5 pb-0 shadow-[0_28px_60px_-30px_rgba(37,99,235,0.3)]">
                {/* Soft diagonal studio reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(130deg,rgba(37,99,235,0.12)_0%,transparent_42%,rgba(255,255,255,0.45)_78%,rgba(37,99,235,0.08)_100%)]"
                />
                <img
                  src={portraitSrc}
                  alt={portraitAlt}
                  width={portraitMedia?.width ?? 700}
                  height={portraitMedia?.height ?? 700}
                  loading="lazy"
                  decoding="async"
                  className="crea-portrait-blend relative z-10 mx-auto max-h-[480px] w-full object-contain object-bottom"
                />
              </div>
            </div>
          </div>

          {/* Editorial biography, signature, education */}
          <div className="lg:col-span-7">
            <span className="crea-mono mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              {about.eyebrow}
            </span>

            <h2
              className="crea-display font-extrabold leading-[1.06] text-[#0F172A]"
              style={{ fontSize: "clamp(2rem, 4vw, 3.35rem)" }}
            >
              {about.title}
            </h2>

            <div className="mt-7 space-y-4 text-base leading-relaxed text-[#475569] sm:text-[17px]">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <p className="crea-serif mt-8 border-l-4 border-[#2563EB] pl-5 text-2xl leading-snug text-[#2563EB] sm:text-3xl">
              {about.signature}
            </p>

            {/* Education in JetBrains Mono */}
            <ul className="mt-9 divide-y divide-[#DBEAFE] border-y border-[#DBEAFE]">
              {about.education.map((entry, idx) => (
                <li
                  key={entry}
                  className="crea-mono flex items-baseline gap-4 py-3.5 text-xs text-[#0F172A] sm:text-[13px]"
                >
                  <span className="shrink-0 font-semibold text-[#2563EB]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{entry}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
