import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Media, ProseBlock, StatItem } from "@/lib/types";
import { asset } from "@/lib/asset";
import { SectionLabel } from "@/components/home2/SectionLabel";

export type PageAccent = "ai" | "marketing" | "leadership";

interface AccentTokens {
  text: string;
  secondary: string;
  border: string;
  bg: string;
  quoteBorder: string;
  stepLine: string;
  hoverText: string;
  glow: string;
}

const ACCENTS: Record<PageAccent, AccentTokens> = {
  ai: {
    text: "text-signal",
    secondary: "text-blue-500",
    border: "border-signal/30",
    bg: "bg-signal/10",
    quoteBorder: "border-signal/70",
    stepLine: "from-signal/50 to-blue-500/30",
    hoverText: "group-hover:text-signal",
    glow: "radial-gradient(55% 45% at 85% 15%, rgba(61,217,197,0.12), transparent), radial-gradient(45% 40% at 10% 85%, rgba(76,125,255,0.12), transparent)",
  },
  marketing: {
    text: "text-signal",
    secondary: "text-signal",
    border: "border-signal/30",
    bg: "bg-signal/10",
    quoteBorder: "border-signal/70",
    stepLine: "from-signal/50 to-signal/20",
    hoverText: "group-hover:text-signal",
    glow: "radial-gradient(55% 45% at 85% 15%, rgba(61,217,197,0.14), transparent)",
  },
  leadership: {
    text: "text-gold-400",
    secondary: "text-gold-400",
    border: "border-gold-500/30",
    bg: "bg-gold-500/10",
    quoteBorder: "border-gold-400/70",
    stepLine: "from-gold-400/50 to-gold-500/20",
    hoverText: "group-hover:text-gold-400",
    glow: "radial-gradient(55% 45% at 85% 15%, rgba(242,181,68,0.14), transparent)",
  },
};

/** Returns true when a media entry has a resolvable source path. */
export function hasMediaSrc(media?: Media): media is Media & { src: string } {
  return Boolean(media?.src);
}

/** Tilted white photo print frame; renders nothing if no image source is provided. */
export function PhotoPrint({
  media,
  tilt = "right",
  className = "",
}: {
  media?: Media;
  tilt?: "left" | "right" | "none";
  className?: string;
}) {
  if (!hasMediaSrc(media)) return null;

  const rotation =
    tilt === "left"
      ? "-rotate-[2.5deg] hover:-rotate-[0.5deg]"
      : tilt === "right"
        ? "rotate-[2.5deg] hover:rotate-[0.5deg]"
        : "";
  const isContain = media.fit === "contain";

  return (
    <figure
      data-reveal
      className={`rounded-xl bg-white p-2.5 shadow-2xl shadow-black/60 transition-transform duration-700 sm:p-3 ${rotation} ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(media.src)}
        alt={media.alt}
        loading="lazy"
        className={
          isContain
            ? "max-h-[520px] w-full rounded-md bg-white object-contain"
            : "aspect-[4/3] w-full rounded-md object-cover"
        }
      />
      {media.caption && (
        <figcaption className="mt-2.5 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
          {media.caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Glass-framed image block used for wide diagrams, screenshots, and cover visuals. */
export function MediaFrame({
  media,
  aspect = "wide",
  className = "",
}: {
  media?: Media;
  aspect?: "wide" | "square" | "auto";
  className?: string;
}) {
  if (!hasMediaSrc(media)) return null;
  const isContain = media.fit === "contain";
  const aspectClass = isContain
    ? "max-h-[540px] w-full bg-white object-contain"
    : aspect === "square"
      ? "aspect-square w-full object-cover"
      : aspect === "auto"
        ? "w-full object-cover"
        : "aspect-[16/9] w-full object-cover";

  return (
    <figure data-reveal className={`glass overflow-hidden rounded-3xl p-2 sm:p-3 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(media.src)} alt={media.alt} loading="lazy" className={`rounded-2xl ${aspectClass}`} />
      {media.caption && (
        <figcaption className="px-3 pb-2 pt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-400">
          {media.caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Opening hero section for secondary and detail pages. */
export function PageHero({
  scene,
  accent,
  eyebrow,
  title,
  subtitle,
  text,
  meta,
  backHref,
  backLabel,
  index,
  media,
}: {
  scene: string;
  accent: PageAccent;
  eyebrow: string;
  title: string;
  subtitle?: string;
  text?: string;
  meta?: string;
  backHref?: string;
  backLabel?: string;
  index?: string;
  media?: Media;
}) {
  const t = ACCENTS[accent];
  const showMedia = hasMediaSrc(media);

  return (
    <section data-scene={scene} className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: t.glow }} />

      <div className="relative mx-auto max-w-content px-6 sm:px-8 lg:px-12">
        {backHref && backLabel && (
          <Link
            href={backHref}
            data-reveal
            className={`group mb-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-400 transition-colors hover:text-ink-900`}
          >
            <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
            {backLabel}
          </Link>
        )}

        {index ? (
          <SectionLabel index={index} label={eyebrow} />
        ) : (
          <div data-reveal className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
            <span className={t.text}>{eyebrow}</span>
            <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
          </div>
        )}

        <div className={showMedia ? "mt-10 grid items-center gap-12 lg:grid-cols-[1.15fr,0.85fr] lg:gap-16" : "mt-10 max-w-4xl"}>
          <div>
            <h1
              data-split
              className="text-balance font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.035em] text-ink-900 sm:text-6xl lg:text-7xl"
            >
              {title}
            </h1>

            {meta && (
              <p data-reveal data-reveal-delay="0.08" className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-ink-400">
                {meta}
              </p>
            )}

            {subtitle && (
              <p
                data-reveal
                data-reveal-delay="0.1"
                className={`mt-6 max-w-2xl text-balance font-display text-xl font-medium leading-snug tracking-tight sm:text-2xl ${
                  accent === "leadership" ? "italic text-gold-400" : "text-gradient"
                }`}
              >
                {subtitle}
              </p>
            )}

            {text && (
              <p data-reveal data-reveal-delay="0.16" className="mt-5 max-w-2xl text-base leading-relaxed text-ink-500 sm:text-lg">
                {text}
              </p>
            )}
          </div>

          {showMedia && (
            <div>
              {media.fit === "contain" ? (
                <PhotoPrint media={media} tilt="right" className="mx-auto max-w-md" />
              ) : (
                <MediaFrame media={media} aspect="wide" />
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Editorial prose section that adapts cleanly whether or not a photo is present. */
export function Prose({
  block,
  accent,
  index,
}: {
  block: ProseBlock;
  accent: PageAccent;
  index?: string;
}) {
  const t = ACCENTS[accent];
  const showMedia = hasMediaSrc(block.media);
  const mediaLeft = block.imageSide === "left";

  return (
    <div>
      {index && block.eyebrow && <SectionLabel index={index} label={block.eyebrow} />}

      <div className={`${index && block.eyebrow ? "mt-10" : ""} grid gap-10 lg:grid-cols-[0.95fr,1.05fr] lg:gap-16`}>
        <div className={showMedia && mediaLeft ? "lg:order-2" : ""}>
          <h2
            data-split
            className="text-balance font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-ink-900 sm:text-4xl lg:text-5xl"
          >
            {block.title}
          </h2>

          {block.emphasis && (
            <p
              data-reveal
              data-reveal-delay="0.1"
              className={`glass mt-8 rounded-2xl border-l-2 ${t.quoteBorder} p-5 font-display text-lg font-medium leading-snug text-ink-900 sm:p-6 sm:text-xl`}
            >
              {block.emphasis}
            </p>
          )}
        </div>

        {showMedia ? (
          <div className={`space-y-8 ${mediaLeft ? "lg:order-1" : ""}`}>
            <div data-reveal className="space-y-5 text-[15px] leading-relaxed text-ink-500 sm:text-base">
              {block.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {block.media.fit === "contain" ? (
              <PhotoPrint media={block.media} tilt={mediaLeft ? "left" : "right"} className="max-w-md" />
            ) : (
              <MediaFrame media={block.media} aspect="wide" />
            )}
          </div>
        ) : (
          <div data-reveal data-reveal-delay="0.1" className="glass relative overflow-hidden rounded-3xl p-7 sm:p-10">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 right-4 select-none font-display text-[7rem] font-extrabold leading-none text-white/[0.03] sm:text-[9rem]"
            >
              {index ?? "01"}
            </span>
            <div className="relative space-y-5 text-[15px] leading-relaxed text-ink-500 sm:text-base">
              {block.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/** Process pipeline rendered from real architecture or approach steps. */
export function FlowSteps({
  steps,
  accent,
}: {
  steps: string[];
  accent: PageAccent;
}) {
  const t = ACCENTS[accent];

  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((step, i) => (
        <li
          key={step}
          data-reveal
          data-reveal-delay={String((i % 3) * 0.06)}
          className="glass group relative flex items-center justify-between gap-4 rounded-2xl p-5 transition-colors duration-300 hover:border-white/20"
        >
          <div className="flex items-center gap-3.5">
            <span
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border ${t.border} ${t.bg} font-mono text-[11px] font-medium ${t.text}`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink-800">{step}</span>
          </div>
          {i < steps.length - 1 && (
            <ArrowRight size={14} className="shrink-0 text-ink-400 transition-transform duration-300 group-hover:translate-x-0.5" />
          )}
        </li>
      ))}
    </ol>
  );
}

/** Compact vertical flow visual used inside index cards that have no cover photo. */
export function FlowDiagram({
  steps,
  index,
  accent,
}: {
  steps: string[];
  index: string;
  accent: PageAccent;
}) {
  const t = ACCENTS[accent];
  const twoCols = steps.length > 4;

  return (
    <div className="relative flex min-h-[230px] flex-col justify-center overflow-hidden px-6 py-7 sm:px-8">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-8 select-none font-display text-[8.5rem] font-extrabold leading-none text-white/[0.035]"
      >
        {index}
      </span>
      <ol className={`relative grid gap-2.5 ${twoCols ? "sm:grid-cols-2 sm:gap-x-5" : ""}`}>
        {steps.map((step, i) => (
          <li key={step} className="flex items-center gap-3">
            <span
              className={`relative grid h-7 w-7 shrink-0 place-items-center rounded-full border ${t.border} ${t.bg} font-mono text-[10px] ${t.text}`}
            >
              {i + 1}
              {!twoCols && i < steps.length - 1 && (
                <span className={`absolute left-1/2 top-full h-2.5 w-px -translate-x-1/2 bg-gradient-to-b ${t.stepLine}`} />
              )}
            </span>
            <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.11em] text-ink-600 transition-colors duration-300 group-hover:border-white/20 group-hover:text-ink-800">
              {step}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Monospaced tag pill. */
export function Pill({ label }: { label: string }) {
  return (
    <span className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-600">
      {label}
    </span>
  );
}

/** Three-column glass stat grid. */
export function StatList({ stats, accent }: { stats: StatItem[]; accent: PageAccent }) {
  const t = ACCENTS[accent];

  return (
    <dl className="grid gap-5 sm:grid-cols-3">
      {stats.map((stat, i) => (
        <div key={stat.label} data-reveal data-reveal-delay={String(i * 0.06)} className="glass rounded-2xl p-6 sm:p-7">
          <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-400">
            <span className={t.text}>0{i + 1}</span>
            <span>·</span>
            <span>{stat.label}</span>
          </dt>
          <dd className="mt-3 font-display text-lg font-bold tracking-tight text-ink-900 sm:text-xl">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Renders a media gallery only when at least one item has a valid image src. */
export function GallerySection({ items }: { items: Media[] }) {
  const validItems = items.filter(hasMediaSrc);
  if (validItems.length === 0) return null;

  const gridClass =
    validItems.length === 1
      ? "max-w-md"
      : validItems.length === 2
        ? "grid gap-8 sm:grid-cols-2"
        : "grid gap-8 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={gridClass}>
      {validItems.map((item, i) =>
        item.fit === "contain" ? (
          <PhotoPrint key={item.src} media={item} tilt={i % 2 === 0 ? "left" : "right"} />
        ) : (
          <MediaFrame key={item.src} media={item} aspect="square" />
        ),
      )}
    </div>
  );
}
