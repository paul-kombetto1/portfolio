interface SectionHeadProps {
  num: string;
  label: string;
  title: string;
  intro?: string;
}

export function SectionHead({ num, label, title, intro }: SectionHeadProps) {
  return (
    <div className="mb-10 sm:mb-12">
      <div data-reveal className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-400">
        <span className="text-signal" aria-hidden="true">
          +
        </span>
        <span className="text-ink-800">
          {num} / {label}
        </span>
        <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
        <span className="hidden text-ink-300 sm:inline" aria-hidden="true">
          SEC-{num}
        </span>
      </div>

      <h2
        data-split
        className="mt-4 font-display text-3xl font-bold tracking-[-0.035em] text-ink-900 sm:text-4xl lg:text-5xl text-balance"
      >
        {title}
      </h2>

      {intro ? (
        <p data-reveal data-reveal-delay="0.1" className="mt-3 max-w-2xl text-balance text-base leading-relaxed text-ink-600">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
