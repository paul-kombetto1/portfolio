import type { ProjectFamily } from "@/lib/eng-types";

export type AccentTone = ProjectFamily | "neutral";

export interface FamilyStyle {
  hex: string;
  text: string;
  border: string;
  hoverBorder: string;
  bgSoft: string;
  dot: string;
  bracket: string;
  badge: string;
}

export const FAMILY_STYLES: Record<AccentTone, FamilyStyle> = {
  iot: {
    hex: "#3DD9C5",
    text: "text-signal",
    border: "border-signal/35",
    hoverBorder: "hover:border-signal/70",
    bgSoft: "bg-signal/10",
    dot: "bg-signal",
    bracket: "border-signal/75",
    badge: "border-signal/40 bg-signal/10 text-signal-soft",
  },
  ai: {
    hex: "#4C7DFF",
    text: "text-blue-400",
    border: "border-blue-500/35",
    hoverBorder: "hover:border-blue-500/70",
    bgSoft: "bg-blue-500/10",
    dot: "bg-blue-500",
    bracket: "border-blue-500/75",
    badge: "border-blue-500/40 bg-blue-500/10 text-blue-100",
  },
  dev: {
    hex: "#F2B544",
    text: "text-gold-400",
    border: "border-gold-500/35",
    hoverBorder: "hover:border-gold-500/70",
    bgSoft: "bg-gold-500/10",
    dot: "bg-gold-500",
    bracket: "border-gold-500/75",
    badge: "border-gold-500/40 bg-gold-500/10 text-gold-100",
  },
  neutral: {
    hex: "#3DD9C5",
    text: "text-signal",
    border: "border-white/15",
    hoverBorder: "hover:border-signal/60",
    bgSoft: "bg-white/[0.04]",
    dot: "bg-signal",
    bracket: "border-signal/65",
    badge: "border-white/20 bg-white/[0.06] text-ink-800",
  },
};
