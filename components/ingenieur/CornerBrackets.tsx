import { FAMILY_STYLES, type AccentTone } from "./family-theme";

interface CornerBracketsProps {
  tone?: AccentTone;
  size?: "sm" | "md";
  inverted?: boolean;
}

export function CornerBrackets({ tone = "neutral", size = "md", inverted = false }: CornerBracketsProps) {
  const bracketClass = inverted
    ? tone === "neutral"
      ? "border-white/50"
      : "border-[#93C5FD]/85"
    : FAMILY_STYLES[tone].bracket;
  const dim = size === "sm" ? "h-2.5 w-2.5" : "h-3.5 w-3.5";

  return (
    <span aria-hidden="true" className="pointer-events-none">
      <span className={`absolute left-0 top-0 ${dim} border-l-2 border-t-2 ${bracketClass}`} />
      <span className={`absolute right-0 top-0 ${dim} border-r-2 border-t-2 ${bracketClass}`} />
      <span className={`absolute bottom-0 left-0 ${dim} border-b-2 border-l-2 ${bracketClass}`} />
      <span className={`absolute bottom-0 right-0 ${dim} border-b-2 border-r-2 ${bracketClass}`} />
    </span>
  );
}
