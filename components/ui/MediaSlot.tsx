import Image from "next/image";
import { Cpu, Megaphone, Users, Sparkle, ImageIcon } from "lucide-react";
import type { Media } from "@/lib/types";

export type MediaVariant = "default" | "ai" | "marketing" | "leadership";

const ICONS: Record<MediaVariant, typeof Cpu> = {
  default: Sparkle,
  ai: Cpu,
  marketing: Megaphone,
  leadership: Users,
};

const SURFACES: Record<MediaVariant, string> = {
  default: "bg-gradient-to-br from-black via-ink-100 to-blue-600 text-blue-400",
  ai: "bg-gradient-to-br from-black via-ink-100 to-blue-600 text-blue-400",
  marketing: "bg-gradient-to-br from-black via-ink-100 to-green-600 text-green-400",
  leadership: "bg-gradient-to-br from-black via-ink-100 to-gold-500/60 text-gold-400",
};

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const ASPECTS: Record<string, string> = {
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/9]",
  ultrawide: "aspect-[21/9]",
};

const CONTAIN_ASPECTS: Record<string, string> = {
  wide: "aspect-square sm:aspect-[16/9]",
  ultrawide: "aspect-square sm:aspect-[21/9]",
};

export function MediaSlot({
  media,
  variant = "default",
  aspect = "landscape",
  className = "",
  rounded = "rounded-2xl",
  // Labels are internal notes ("Hero — portrait…"); keep them off the public site.
  showLabel = false,
}: {
  media: Media;
  variant?: MediaVariant;
  aspect?: keyof typeof ASPECTS;
  className?: string;
  rounded?: string;
  showLabel?: boolean;
}) {
  const Icon = ICONS[variant];
  // Whole-image visuals (often square posters) would be tiny in a wide strip on phones.
  const aspectClass =
    media.src && media.fit === "contain" && CONTAIN_ASPECTS[aspect]
      ? CONTAIN_ASPECTS[aspect]
      : ASPECTS[aspect] ?? ASPECTS.landscape;

  if (media.src) {
    // next/image does not prefix basePath for string sources in a static export.
    const src = media.src.startsWith("/") ? `${BASE_PATH}${media.src}` : media.src;
    const contain = media.fit === "contain";
    return (
      <figure
        className={`relative overflow-hidden ${contain ? "bg-black" : ""} ${rounded} ${aspectClass} ${className}`}
      >
        <Image
          src={src}
          alt={media.alt}
          fill
          className={contain ? "object-contain" : "object-cover"}
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
        {media.caption && (
          <figcaption className="absolute inset-x-0 bottom-0 bg-black/70 px-4 py-2 text-xs text-white">
            {media.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <div
      className={`grain-surface relative flex flex-col items-center justify-center gap-3 overflow-hidden border border-ink-200/60 ${SURFACES[variant]} ${rounded} ${aspectClass} ${className}`}
      role="img"
      aria-label={media.alt}
    >
      <Icon size={28} strokeWidth={1.5} className="relative z-10 opacity-80" />
      {showLabel && (
        <span className="relative z-10 px-6 text-center font-mono text-[10px] uppercase tracking-[0.18em] opacity-60">
          {media.label}
        </span>
      )}
    </div>
  );
}

export function MediaIconFallback() {
  return <ImageIcon size={20} />;
}
