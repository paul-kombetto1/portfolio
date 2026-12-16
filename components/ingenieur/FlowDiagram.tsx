import { FAMILY_STYLES, type AccentTone } from "./family-theme";

interface FlowDiagramProps {
  steps: string[];
  color?: AccentTone;
}

export function FlowDiagram({ steps, color = "neutral" }: FlowDiagramProps) {
  if (steps.length === 0) return null;
  const style = FAMILY_STYLES[color];

  return (
    <div role="list" className="flex flex-col items-stretch md:flex-row md:items-center">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        const stepCode = String(index + 1).padStart(2, "0");

        return (
          <div
            key={`${stepCode}-${step}`}
            role="listitem"
            className="flex min-w-0 flex-col items-center md:flex-1 md:flex-row"
          >
            <div className="flex w-full min-w-0 flex-1 flex-col justify-between gap-1.5 rounded-2xl border border-[#E6EBF2] bg-white p-4 shadow-[0_1px_2px_rgba(10,22,51,0.04)] transition-colors duration-300 hover:border-[#D5DEEA]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[#64748B]">{stepCode}</span>
                <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold leading-snug text-[#0A1633]">{step}</p>
            </div>

            {!isLast ? (
              <>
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
