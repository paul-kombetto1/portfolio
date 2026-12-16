import { Camera, Play } from "lucide-react";
import type { EngMedia } from "@/lib/eng-types";
import { asset } from "@/lib/asset";
import { CornerBrackets } from "./CornerBrackets";
import { FAMILY_STYLES, type AccentTone } from "./family-theme";

export type MediaRatio = "16/9" | "16/10" | "4/3" | "1/1" | "4/5";

export interface MediaFrameProps {
  media: EngMedia;
  ratio?: MediaRatio;
  color?: AccentTone;
  placeholderText?: string;
  illustrationText?: string;
  video?: boolean;
  figCode?: string;
  priority?: boolean;
  inverted?: boolean;
  className?: string;
}

const RATIO_CLASSES: Record<MediaRatio, string> = {
  "16/9": "aspect-video",
  "16/10": "aspect-[16/10]",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
  "4/5": "aspect-[4/5]",
};

export function MediaFrame({
  media,
  ratio = "16/10",
  color = "neutral",
  placeholderText = "Photo à venir",
  illustrationText = "Illustration",
  video = false,
  figCode,
  priority = false,
  inverted = false,
  className = "",
}: MediaFrameProps) {
  const style = FAMILY_STYLES[color];
  const figTag = figCode ? `FIG. ${figCode} · ${media.label}` : `FIG. ${media.label}`;
  const fitClass = media.fit === "contain" ? "object-contain p-3" : "object-cover";

  return (
    <figure className={`min-w-0 ${className}`}>
      <div
        className={`group/frame relative w-full overflow-hidden border ${
          inverted ? "border-white/20 bg-white/10" : "border-[#E2E8F0] bg-[#F5F8FF]"
        } ${RATIO_CLASSES[ratio]}`}
      >
        <CornerBrackets tone={color} size="sm" inverted={inverted} />

        <div className="pointer-events-none absolute left-2.5 right-2.5 top-2.5 z-10 flex items-center justify-between gap-2">
          <span
            className={`inline-flex max-w-[85%] items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur-sm ${
              inverted
                ? "border-white/20 bg-[#0B1B3F]/80 text-white"
                : "border-[#E2E8F0] bg-white/90 text-[#0B1B3F]"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${inverted ? "bg-[#93C5FD]" : style.dot}`}
              aria-hidden="true"
            />
            <span className="truncate">{figTag}</span>
          </span>
          {video ? (
            <span
              className={`shrink-0 border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] backdrop-blur-sm ${
                inverted
                  ? "border-white/20 bg-[#0B1B3F]/80 text-[#DBEAFE]"
                  : "border-[#E2E8F0] bg-white/90 text-[#475569]"
              }`}
            >
              VID
            </span>
          ) : null}
        </div>

        {media.src ? (
          <>
            {/* eslint-disable-next-line @next/next/next/no-img-element */}
            <img
              src={asset(media.src)}
              alt={media.alt}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : undefined}
              className={`h-full w-full ${fitClass} transition-transform duration-500 ease-out group-hover/frame:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover/frame:scale-100`}
            />
            {media.illustration ? (
              <span
                className={`pointer-events-none absolute bottom-2.5 right-2.5 z-10 border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] backdrop-blur-sm ${
                  inverted
                    ? "border-white/20 bg-[#0B1B3F]/80 text-[#DBEAFE]"
                    : "border-[#E2E8F0] bg-white/90 text-[#64748B]"
                }`}
              >
                {illustrationText}
              </span>
            ) : null}
            {video ? (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 flex items-center justify-center ${
                  inverted ? "bg-[#0B1B3F]/30" : "bg-[#0B1B3F]/15"
                }`}
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-full border backdrop-blur-sm ${
                    inverted
                      ? "border-white/30 bg-[#0B1B3F]/85 text-white"
                      : `${style.border} bg-white/95 ${style.text} shadow-sm`
                  }`}
                >
                  <Play size={18} className="translate-x-0.5" />
                </span>
              </div>
            ) : null}
          </>
        ) : (
          <div
            className={`${
              inverted ? "eng-placeholder-bg-dark" : "eng-placeholder-bg"
            } relative flex h-full w-full flex-col items-center justify-center p-5 text-center`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: inverted
                  ? "radial-gradient(circle at 50% 50%, rgba(147, 197, 253, 0.14) 0%, transparent 65%)"
                  : `radial-gradient(circle at 50% 50%, ${style.hex}14 0%, transparent 65%)`,
              }}
            />

            <span
              aria-hidden="true"
              className={`pointer-events-none absolute h-px w-28 ${
                inverted ? "bg-white/25" : "bg-[#2563EB]/20"
              }`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute h-24 w-px ${
                inverted ? "bg-white/25" : "bg-[#2563EB]/20"
              }`}
            />

            <div className="relative z-[1] flex flex-col items-center gap-2.5">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-full border shadow-sm transition-transform duration-300 group-hover/frame:scale-105 ${
                  inverted
                    ? "border-white/30 bg-white/10 text-[#93C5FD]"
                    : `${style.border} bg-white ${style.text}`
                }`}
              >
                {video ? <Play size={18} className="translate-x-0.5" /> : <Camera size={18} />}
              </div>

              <div className="space-y-1 px-2">
                <p
                  className={`font-mono text-[10px] uppercase tracking-[0.2em] ${
                    inverted ? "text-[#93C5FD]" : style.text
                  }`}
                >
                  {placeholderText}
                </p>
                <p
                  className={`line-clamp-2 max-w-[22ch] text-xs font-medium ${
                    inverted ? "text-white/90" : "text-[#334155]"
                  }`}
                >
                  {media.label}
                </p>
              </div>
            </div>

            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-2 right-2.5 font-mono text-[9px] uppercase tracking-[0.16em] ${
                inverted ? "text-[#93C5FD]/80" : "text-[#64748B]"
              }`}
            >
              {ratio} // SLOT
            </span>
          </div>
        )}
      </div>

      <figcaption
        className={`mt-2 flex items-center justify-between gap-3 font-mono text-[11px] tracking-[0.06em] ${
          inverted ? "text-[#DBEAFE]" : "text-[#64748B]"
        }`}
      >
        <span className="min-w-0 truncate">
          <span className={inverted ? "text-[#93C5FD]" : style.text} aria-hidden="true">
            +{" "}
          </span>
          {media.label}
        </span>
        {media.credit ? (
          <span
            title={media.credit}
            className={`max-w-[55%] shrink-0 truncate text-[10px] ${
              inverted ? "text-[#93C5FD]/80" : "text-[#64748B]"
            }`}
          >
            {media.credit}
          </span>
        ) : (
          <span className={`shrink-0 text-[10px] ${inverted ? "text-[#93C5FD]/80" : "text-[#64748B]"}`}>
            {video ? "VIDEO" : ratio}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
