import { Camera, Play } from "lucide-react";
import type { EngMedia } from "@/lib/eng-types";
import { asset } from "@/lib/asset";

export type MediaRatio = "16/9" | "16/10" | "4/3" | "1/1" | "4/5";

export interface MediaFrameProps {
  media: EngMedia;
  ratio?: MediaRatio;
  placeholderText?: string;
  illustrationText?: string;
  video?: boolean;
  priority?: boolean;
  showCaption?: boolean;
  /** Visible blue outline, used for everything that belongs to a project. */
  framed?: boolean;
  rounded?: "none" | "2xl" | "3xl";
  className?: string;
}

const RATIO_CLASSES: Record<MediaRatio, string> = {
  "16/9": "aspect-video",
  "16/10": "aspect-[16/10]",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
  "4/5": "aspect-[4/5]",
};

const ROUNDED_CLASSES: Record<"none" | "2xl" | "3xl", string> = {
  none: "",
  "2xl": "rounded-2xl",
  "3xl": "rounded-3xl",
};

export function MediaFrame({
  media,
  ratio = "16/10",
  placeholderText = "Photo à venir",
  illustrationText = "Illustration",
  video = false,
  priority = false,
  showCaption = true,
  framed = false,
  rounded = "2xl",
  className = "",
}: MediaFrameProps) {
  const fitClass = media.fit === "contain" ? "object-contain p-4" : "object-cover";
  const radiusClass = ROUNDED_CLASSES[rounded];

  return (
    <figure className={`min-w-0 ${className}`}>
      <div
        className={`group/frame relative w-full overflow-hidden ${radiusClass} ${framed ? "border-2 border-[#2563EB]/60" : rounded === "none" ? "" : "border border-[#E6EBF2]"} bg-white ${RATIO_CLASSES[ratio]}`}
      >
        {media.src ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(media.src)}
              alt={media.alt}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : undefined}
              className={`h-full w-full ${fitClass} transition-transform duration-700 ease-out group-hover/frame:scale-[1.04] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover/frame:scale-100 motion-reduce:group-hover:scale-100`}
            />
            {media.illustration ? (
              <span className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-medium text-[#475569] backdrop-blur">
                {illustrationText}
              </span>
            ) : null}
            {video ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0A1633]/10"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[#2563EB] shadow-[0_8px_24px_-6px_rgba(10,22,51,0.2)] backdrop-blur-sm">
                  <Play size={20} className="translate-x-0.5" />
                </span>
              </div>
            ) : null}
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#F7F9FC] p-6 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6EBF2] bg-white text-[#2563EB] shadow-[0_1px_2px_rgba(10,22,51,0.04)]">
              {video ? <Play size={18} className="translate-x-0.5" /> : <Camera size={18} />}
            </div>
            <p className="mt-3 text-xs font-medium text-[#64748B]">{placeholderText}</p>
            <p className="mt-1 line-clamp-2 max-w-[24ch] text-sm font-medium text-[#0A1633]">
              {media.label}
            </p>
          </div>
        )}
      </div>

      {showCaption && (media.label || media.credit) ? (
        <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-xs text-[#64748B]">
          {media.label ? <span className="min-w-0 truncate">{media.label}</span> : null}
          {media.credit ? (
            <span title={media.credit} className="max-w-full shrink-0 truncate text-[11px] text-[#94A3B8]">
              {media.credit}
            </span>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
