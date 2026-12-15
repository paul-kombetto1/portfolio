import { Briefcase, GraduationCap, HeartHandshake } from "lucide-react";
import type { JourneyContent, TimelineEntry } from "@/lib/types";
import { SectionLabel } from "@/components/home2/SectionLabel";

function Timeline({ entries, currentLabel }: { entries: TimelineEntry[]; currentLabel: string }) {
  return (
    <ol className="relative ml-1.5 border-l border-white/10">
      {entries.map((e) => (
        <li key={e.title + e.period} data-reveal className="relative pb-10 pl-7 last:pb-0">
          <span
            className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full ${
              e.current ? "bg-signal shadow-[0_0_0_4px_rgba(61,217,197,0.18)]" : "border border-white/30 bg-paper"
            }`}
          />
          <p className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-400">
            {e.period}
            {e.current && (
              <span className="rounded-full border border-signal/30 bg-signal/10 px-2 py-0.5 text-[9px] text-signal">{currentLabel}</span>
            )}
          </p>
          <h4 className="mt-2 font-display text-xl font-bold tracking-tight text-ink-900">{e.title}</h4>
          <p className="mt-0.5 text-sm font-medium text-ink-600">{e.org}</p>
          <ul className="mt-3 space-y-1.5">
            {e.bullets.map((b) => (
              <li key={b} className="flex gap-2 text-sm leading-relaxed text-ink-500">
                <span className="mt-[0.55em] h-px w-2.5 shrink-0 bg-signal/70" />
                {b}
              </li>
            ))}
          </ul>
          {e.note && <p className="mt-3 inline-flex rounded-md bg-gold-500/10 px-2 py-1 text-xs font-medium text-gold-400">{e.note}</p>}
        </li>
      ))}
    </ol>
  );
}

function Heading({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <h3 data-reveal className="mb-8 flex items-center gap-3 font-display text-lg font-semibold text-ink-900">
      <span className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-signal">{icon}</span>
      {label}
    </h3>
  );
}

export function JourneyV2({ journey }: { journey: JourneyContent }) {
  return (
    <section id="journey" data-scene="1" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
        <SectionLabel index="05" label={journey.label} />
        <h2
          data-split
          className="mt-10 font-display text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-ink-900 sm:text-6xl lg:text-7xl"
        >
          {journey.title}
        </h2>

        <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Heading icon={<Briefcase size={16} />} label={journey.experienceLabel} />
            <Timeline entries={journey.experience} currentLabel={journey.currentLabel} />
          </div>
          <div className="space-y-14">
            <div>
              <Heading icon={<GraduationCap size={16} />} label={journey.educationLabel} />
              <Timeline entries={journey.education} currentLabel={journey.currentLabel} />
            </div>
            <div>
              <Heading icon={<HeartHandshake size={16} />} label={journey.engagementLabel} />
              <Timeline entries={journey.engagement} currentLabel={journey.currentLabel} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
