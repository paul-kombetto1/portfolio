import { Fragment } from "react";

/** Renders words between *asterisks* in royal blue, with a hand-drawn underline that draws on load. */
export function Accent({ text, underline = false }: { text: string; underline?: boolean }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (!part.startsWith("*")) return <Fragment key={i}>{part}</Fragment>;
        const word = part.slice(1, -1);
        return (
          <span key={i} className="pp-accent">
            {word}
            {underline && (
              <svg className="pp-underline" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 9.5 C 45 3, 95 4.5, 140 6.5 S 185 9, 197 5" pathLength={1} style={{ animationDelay: `${0.5 + i * 0.25}s` }} />
              </svg>
            )}
          </span>
        );
      })}
    </>
  );
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  center = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} data-reveal>
      <p className="pp-eyebrow">{eyebrow}</p>
      <h2 className="pp-h2 mt-4">{title}</h2>
      {intro && <p className="pp-lede mt-5">{intro}</p>}
    </div>
  );
}
