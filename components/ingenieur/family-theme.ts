import type { ProjectFamily } from "@/lib/eng-types";

export type AccentTone = ProjectFamily | "neutral";

export interface FamilyStyle {
  hex: string;
  text: string;
  border: string;
  hoverBorder: string;
  bgSoft: string;
  dot: string;
}

export const FAMILY_STYLES: Record<AccentTone, FamilyStyle> = {
  iot: {
    hex: "#0284C7",
    text: "text-[#0284C7]",
    border: "border-[#E6EBF2]",
    hoverBorder: "hover:border-[#D5DEEA]",
    bgSoft: "bg-[#E0F2FE]",
    dot: "bg-[#0284C7]",
  },
  ai: {
    hex: "#2563EB",
    text: "text-[#2563EB]",
    border: "border-[#E6EBF2]",
    hoverBorder: "hover:border-[#D5DEEA]",
    bgSoft: "bg-[#EEF4FF]",
    dot: "bg-[#2563EB]",
  },
  dev: {
    hex: "#4F46E5",
    text: "text-[#4F46E5]",
    border: "border-[#E6EBF2]",
    hoverBorder: "hover:border-[#D5DEEA]",
    bgSoft: "bg-[#EEF2FF]",
    dot: "bg-[#4F46E5]",
  },
  auto: {
    hex: "#0891B2",
    text: "text-[#0891B2]",
    border: "border-[#E6EBF2]",
    hoverBorder: "hover:border-[#D5DEEA]",
    bgSoft: "bg-[#ECFEFF]",
    dot: "bg-[#0891B2]",
  },
  neutral: {
    hex: "#2563EB",
    text: "text-[#2563EB]",
    border: "border-[#E6EBF2]",
    hoverBorder: "hover:border-[#D5DEEA]",
    bgSoft: "bg-[#F5F8FF]",
    dot: "bg-[#2563EB]",
  },
};
