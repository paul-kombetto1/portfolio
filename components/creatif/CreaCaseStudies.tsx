"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CreaCase, CreaDictionary, CreaLang } from "@/lib/creatif-types";
import type { CreaMedia } from "@/content/creatif/media";
import { asset } from "@/lib/asset";
import { formatMediaAlt } from "@/lib/creatif-content";

type CreaCaseStudiesProps = {
  lang: CreaLang;
  dict: CreaDictionary;
  mediaById: Map<string, CreaMedia>;
};

export function CreaCaseStudies({ lang, dict, mediaById }: CreaCaseStudiesProps) {
  return (
    <section id="work" className="relative border-t border-[#E2E8F0] bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section header */}
        <div className="mb-12 flex flex-col gap-5 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="crea-mono mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              {dict.cases.eyebrow}
            </span>
            <h2
              className="crea-display font-extrabold leading-[1.03] text-[#0F172A]"
              style={{ fontSize: "clamp(2.1rem, 4.6vw, 3.8rem)" }}
            >
              {dict.cases.title}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#475569] sm:text-base">
            {dict.cases.intro}
          </p>
        </div>

        {/* 4 compact summary cards (2x2 on desktop, 1 column on mobile) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {dict.cases.items.map((item: CreaCase, idx: number) => {
            const num = String(idx + 1).padStart(2, "0");
            const headline = item.results[item.headlineResult] ?? item.results[0];
            const covers = item.coverIds
              .map((id) => mediaById.get(id))
              .filter((m): m is CreaMedia => Boolean(m));
            const href = `/creatif/${lang}/cas/${item.slug}/`;

            return (
              <article
                key={item.slug}
                id={`case-${item.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-[0_14px_34px_-26px_rgba(15,23,42,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#93C5FD] hover:shadow-[0_24px_52px_-28px_rgba(37,99,235,0.26)] sm:p-8"
              >
                <div>
                  {/* Number + orgName · year */}
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <span
                      className="crea-outline-num"
                      style={{ fontSize: "clamp(2.35rem, 3.4vw, 3.1rem)" }}
                    >
                      {num}
                    </span>

                    <div className="crea-mono flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full bg-[#EFF6FF] px-3 py-1 font-semibold text-[#1D4ED8]">
                        {item.orgName}
                      </span>
                      <span className="text-[#CBD5E1]" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-medium text-[#64748B]">{item.year}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="crea-display text-xl font-extrabold leading-[1.12] text-[#0F172A] sm:text-2xl">
                    <Link
                      href={href}
                      className="transition-colors hover:text-[#2563EB]"
                    >
                      {item.title}
                    </Link>
                  </h3>

                  {/* Short summary */}
                  <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-[15px]">
                    {item.summary}
                  </p>
                </div>

                {/* Headline result + 2 small cover thumbnails */}
                <div className="mt-6 flex flex-col gap-4 border-y border-[#E2E8F0] py-5 sm:flex-row sm:items-center sm:justify-between">
                  {headline && (
                    <div className="min-w-0 flex-1 rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/75 px-4 py-3.5">
                      <p className="crea-display whitespace-nowrap text-2xl font-extrabold leading-none text-[#2563EB] sm:text-3xl">
                        {headline.value}
                      </p>
                      <p className="mt-1.5 text-xs leading-snug text-[#0F172A] sm:text-[13px]">
                        {headline.label}
                      </p>
                    </div>
                  )}

                  {covers.length > 0 && (
                    <div className="flex shrink-0 items-center gap-2.5">
                      {covers.map((media) => (
                        <div
                          key={media.id}
                          className="h-24 w-24 overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#EFF6FF] sm:h-[108px] sm:w-[108px]"
                        >
                          <img
                            src={asset(media.thumb)}
                            alt={formatMediaAlt(media, dict, lang)}
                            width={media.width}
                            height={media.height}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Read more CTA */}
                <div className="mt-5">
                  <Link
                    href={href}
                    className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#2563EB]/20 transition-all hover:bg-[#1D4ED8]"
                  >
                    <span>{dict.cases.labels.readMore}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
