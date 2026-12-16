import { FAMILY_STYLES, type AccentTone } from "./family-theme";

interface FlowDiagramProps {
  steps: string[];
  color?: AccentTone;
}

export function FlowDiagram({ steps, color = "neutral" }: FlowDiagramProps) {
  if (steps.length === 0) return null;
  const style = FAMILY_STYLES[color];

  return (
    <div
      role="list"
      className="flex flex-col items-stretch md:flex-row md:items-center"
    >
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        const stepCode = String(index + 1).padStart(2, "0");

        return (
          <div
            key={`${stepCode}-${step}`}
            role="listitem"
            className="flex min-w-0 flex-col items-center md:flex-1 md:flex-row"
          >
            <div
              className={`relative flex w-full min-w-0 flex-1 flex-col justify-between gap-1.5 border bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(30,64,175,0.15)] transition-colors duration-300 ${style.border} ${style.hoverBorder}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`font-mono text-[10px] uppercase tracking-[0.18em] ${style.text}`}>
                  [{stepCode}]
                </span>
                <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold leading-snug text-[#0B1B3F]">{step}</p>
            </div>

            {!isLast ? (
              <>
                {/* Mobile vertical connector */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 36"
                  className="my-1 h-8 w-6 shrink-0 md:hidden"
                  fill="none"
                >
                  <line
                    x1="12"
                    y1="2"
                    x2="12"
                    y2="28"
                    stroke={style.hex}
                    strokeWidth="1.75"
                    className="eng-flow-line"
                  />
                  <polygon points="7,25 17,25 12,34" fill={style.hex} />
                </svg>

                {/* Desktop horizontal connector */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 40 24"
                  className="mx-1 hidden h-6 w-8 shrink-0 md:block lg:w-10"
                  fill="none"
                >
                  <line
                    x1="2"
                    y1="12"
                    x2="31"
                    y2="12"
                    stroke={style.hex}
                    strokeWidth="1.75"
                    className="eng-flow-line"
                  />
                  <polygon points="29,7 29,17 38,12" fill={style.hex} />
                </svg>
              </>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
