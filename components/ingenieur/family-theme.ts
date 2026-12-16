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
    hex: "#0284C7",
    text: "text-[#0369A1]",
    border: "border-[#0284C7]/35",
    hoverBorder: "hover:border-[#0284C7]/70",
    bgSoft: "bg-[#E0F2FE]",
    dot: "bg-[#0284C7]",
    bracket: "border-[#0284C7]/70",
    badge: "border-[#0284C7]/35 bg-[#E0F2FE] text-[#0369A1]",
  },
  ai: {
    hex: "#2563EB",
    text: "text-[#2563EB]",
    border: "border-[#2563EB]/35",
    hoverBorder: "hover:border-[#2563EB]/70",
    bgSoft: "bg-[#DBEAFE]",
    dot: "bg-[#2563EB]",
    bracket: "border-[#2563EB]/70",
    badge: "border-[#2563EB]/30 bg-[#DBEAFE] text-[#1D4ED8]",
  },
  dev: {
    hex: "#4F46E5",
    text: "text-[#4F46E5]",
    border: "border-[#4F46E5]/35",
    hoverBorder: "hover:border-[#4F46E5]/70",
    bgSoft: "bg-[#E0E7FF]",
    dot: "bg-[#4F46E5]",
    bracket: "border-[#4F46E5]/70",
    badge: "border-[#4F46E5]/30 bg-[#E0E7FF] text-[#4338CA]",
  },
  auto: {
    hex: "#0891B2",
    text: "text-[#0E7490]",
    border: "border-[#0891B2]/35",
    hoverBorder: "hover:border-[#0891B2]/70",
    bgSoft: "bg-[#CFFAFE]",
    dot: "bg-[#0891B2]",
    bracket: "border-[#0891B2]/70",
    badge: "border-[#0891B2]/35 bg-[#CFFAFE] text-[#0E7490]",
  },
  neutral: {
    hex: "#2563EB",
    text: "text-[#2563EB]",
    border: "border-[#CBD5E1]",
    hoverBorder: "hover:border-[#2563EB]/60",
    bgSoft: "bg-[#F5F8FF]",
    dot: "bg-[#2563EB]",
    bracket: "border-[#2563EB]/50",
    badge: "border-[#CBD5E1] bg-[#F5F8FF] text-[#334155]",
  },
};
