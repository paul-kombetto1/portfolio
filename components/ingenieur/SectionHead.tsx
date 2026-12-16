interface SectionHeadProps {
  num: string;
  label: string;
  title: string;
  intro?: string;
  inverted?: boolean;
}

export function SectionHead({ num, label, title, intro, inverted = false }: SectionHeadProps) {
  return (
    <div className="mb-10 sm:mb-12">
      <div
        data-reveal
        className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] ${
          inverted ? "text-[#DBEAFE]" : "text-[#64748B]"
        }`}
      >
        <span className={inverted ? "text-[#93C5FD]" : "text-[#2563EB]"} aria-hidden="true">
          +
        </span>
        <span className={inverted ? "font-medium text-white" : "font-medium text-[#0B1B3F]"}>
          {num} / {label}
        </span>
        <span className={`h-px flex-1 ${inverted ? "bg-white/20" : "bg-[#E2E8F0]"}`} aria-hidden="true" />
        <span className={`hidden sm:inline ${inverted ? "text-[#93C5FD]" : "text-[#64748B]"}`} aria-hidden="true">
          SEC-{num}
        </span>
      </div>

      <h2
        data-split
        className={`mt-4 font-display text-3xl font-bold tracking-[-0.035em] sm:text-4xl lg:text-5xl text-balance ${
          inverted ? "text-white" : "text-[#0B1B3F]"
        }`}
      >
        {title}
      </h2>

      {intro ? (
        <p
          data-reveal
          data-reveal-delay="0.1"
          className={`mt-3 max-w-2xl text-balance text-base leading-relaxed ${
            inverted ? "text-[#DBEAFE]" : "text-[#334155]"
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
