"use client";

import { useState } from "react";
import type { PersoDictionary, PersoEvent } from "@/lib/personnel-types";
import { SectionHead } from "./Accent";

type Kind = PersoEvent["kind"];
const ORDER: Kind[] = ["travel", "conference", "hackathon", "tech"];

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
    </svg>
  );
}

export function PersoEvents({ events }: { events: PersoDictionary["events"] }) {
  const [filter, setFilter] = useState<Kind | "all">("all");
  const kinds = ORDER.filter((k) => events.items.some((e) => e.kind === k));
  const shown = filter === "all" ? events.items : events.items.filter((e) => e.kind === filter);

  return (
    <section id="events" className="pp-section pp-dark pp-grid">
      <div className="pp-wrap">
        <SectionHead eyebrow={events.eyebrow} title={events.title} intro={events.intro} />
        <div className="mt-10 flex flex-wrap gap-2" data-reveal>
          <button type="button" className="pp-chip" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
            <span aria-hidden="true">✱</span>
            <span className="sr-only">{events.eyebrow}</span>
            <span className="pp-chip-count">{events.items.length}</span>
          </button>
          {kinds.map((k) => (
            <button key={k} type="button" className="pp-chip" aria-pressed={filter === k} onClick={() => setFilter(k)}>
              {events.kinds[k]}
              <span className="pp-chip-count">{events.items.filter((e) => e.kind === k).length}</span>
            </button>
          ))}
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-reveal aria-live="polite">
          {shown.map((e, i) => {
            const travel = e.kind === "travel";
            return (
              <li
                key={`${filter}-${e.name}`}
                className={`pp-event${travel ? " is-travel" : ""}`}
                style={{ animationDelay: `${Math.min(i, 8) * 0.04}s` }}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="pp-mono text-[0.8rem] font-semibold text-[var(--pp-deep)]">{e.year}</span>
                  <span className={`pp-pill !py-1 text-[0.72rem] ${travel ? "!border-[#2554E8] !bg-[#2554E8] !text-white" : ""}`}>
                    {travel && <PinIcon />}
                    <span className={travel ? "ml-1.5" : ""}>{events.kinds[e.kind]}</span>
                  </span>
                </div>
                <h3 className="pp-h3 mt-5 !text-[1.2rem]">{e.name}</h3>
                <p className="mt-2 flex items-center gap-1.5 text-[0.9rem] font-medium text-[var(--pp-deep)]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                    <circle cx="12" cy="9.5" r="2.5" />
                  </svg>
                  {e.place}
                </p>
                {e.note && <p className="mt-4 text-[0.92rem] leading-relaxed">{e.note}</p>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
