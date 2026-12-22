import type { CreaCase, CreaCategory, CreaDictionary, CreaLang, CreaOrgId } from "@/lib/creatif-types";
import { CREA_MEDIA, type CreaMedia } from "@/content/creatif/media";
import fr from "@/content/creatif/fr";
import en from "@/content/creatif/en";

export const CREA_LANGS: CreaLang[] = ["fr", "en"];

const DICTIONARIES: Record<CreaLang, CreaDictionary> = {
  fr,
  en,
};

export function isCreaLang(lang: string): lang is CreaLang {
  return CREA_LANGS.includes(lang as CreaLang);
}

export function getCreaDictionary(lang: CreaLang): CreaDictionary {
  return DICTIONARIES[lang];
}

const MEDIA_MAP = new Map<string, CreaMedia>(CREA_MEDIA.map((item) => [item.id, item]));

export function getMediaById(id: string): CreaMedia | undefined {
  return MEDIA_MAP.get(id);
}

export function getPortraitMedia(): CreaMedia | undefined {
  return MEDIA_MAP.get("portrait");
}

export function getGalleryMedia(): CreaMedia[] {
  return CREA_MEDIA.filter((item) => item.id !== "portrait" && item.cat !== "portrait");
}

export function getVisualsMedia(): CreaMedia[] {
  return CREA_MEDIA.filter(
    (item) => item.kind === "image" && item.id !== "portrait" && item.cat !== "portrait",
  );
}

export function getVideosMedia(): CreaMedia[] {
  return CREA_MEDIA.filter((item) => item.kind === "video");
}

export function getOrgMedia(org: CreaOrgId): { images: CreaMedia[]; videos: CreaMedia[] } {
  const images: CreaMedia[] = [];
  const videos: CreaMedia[] = [];

  for (const item of CREA_MEDIA) {
    if (item.org !== org || item.id === "portrait" || item.cat === "portrait") continue;
    if (item.kind === "video") {
      videos.push(item);
    } else {
      images.push(item);
    }
  }

  return { images, videos };
}

export function getCaseSlugs(): string[] {
  return fr.cases.items.map((item) => item.slug);
}

export function getCaseBySlug(
  lang: CreaLang,
  slug: string,
): { item: CreaCase; index: number; next: CreaCase } | undefined {
  const items = getCreaDictionary(lang).cases.items;
  const index = items.findIndex((c) => c.slug === slug);
  if (index === -1) return undefined;
  const next = items[(index + 1) % items.length];
  return { item: items[index], index, next };
}

/**
 * Curated lead selection across all 4 brands for the 3D Hero Orbit halo
 * (and mobile / fallback miniature ribbons), followed by the remaining visuals.
 */
const ORBIT_PREFERRED_IDS: string[] = [
  "gavel-2025-03-15_1",
  "tt-2025-04-09_1",
  "liam-notre-mission",
  "kawa-2026-09-17_1",
  "gavel-2025-07-24_1",
  "tt-carousel-1",
  "liam-notre-vision",
  "kawa-carousel-1",
  "gavel-2025-03-08_1",
  "tt-2025-03-19_2",
  "liam-nos-services",
  "kawa-2026-09-15_fluidpay_1",
  "gavel-2025-07-12_1",
  "tt-2025-05-05_1",
  "liam-presence-geographique",
];

const ORBIT_MAX_ITEMS = 48;

export function getOrbitMedia(limit = ORBIT_MAX_ITEMS): CreaMedia[] {
  const picked: CreaMedia[] = [];
  const used = new Set<string>();

  for (const id of ORBIT_PREFERRED_IDS) {
    if (picked.length >= limit) break;
    const found = MEDIA_MAP.get(id);
    if (
      found &&
      found.kind === "image" &&
      found.id !== "portrait" &&
      found.cat !== "portrait" &&
      !used.has(found.id)
    ) {
      picked.push(found);
      used.add(found.id);
    }
  }

  if (picked.length < limit) {
    // Interleave remaining eligible images across brands so every brand is evenly represented
    const byOrg = new Map<string, CreaMedia[]>();
    for (const item of CREA_MEDIA) {
      if (
        item.kind === "image" &&
        item.id !== "portrait" &&
        item.cat !== "portrait" &&
        !used.has(item.id)
      ) {
        const bucket = byOrg.get(item.org) ?? [];
        bucket.push(item);
        byOrg.set(item.org, bucket);
      }
    }

    const queues = Array.from(byOrg.values());
    let added = true;
    while (picked.length < limit && added) {
      added = false;
      for (const queue of queues) {
        if (picked.length >= limit) break;
        const next = queue.shift();
        if (next && !used.has(next.id)) {
          picked.push(next);
          used.add(next.id);
          added = true;
        }
      }
    }
  }

  return picked;
}

export function isCreaOrgId(org: string): org is CreaOrgId {
  return org === "gavel" || org === "touttalent" || org === "liam" || org === "kawa" || org === "autre";
}

export function isCreaCategory(cat: string): cat is CreaCategory {
  return (
    cat === "events" ||
    cat === "moments" ||
    cat === "recruitment" ||
    cat === "brand" ||
    cat === "identity" ||
    cat === "carousel" ||
    cat === "video"
  );
}

export function getOrgLabel(item: CreaMedia, dict: CreaDictionary): string {
  return isCreaOrgId(item.org) ? dict.creation.orgs[item.org] : item.org;
}

export function formatMediaAlt(item: CreaMedia, dict: CreaDictionary, lang: CreaLang): string {
  const orgLabel = getOrgLabel(item, dict);
  if (item.kind === "video") {
    return `${dict.creation.videoLabel} · ${orgLabel} · ${item.year}`;
  }
  if (lang === "fr") {
    return `Création pour ${orgLabel}, ${item.year}`;
  }
  return `Creative work for ${orgLabel}, ${item.year}`;
}

export type AccentSegment = {
  text: string;
  accent: boolean;
};

/** Splits text with *accented words* into plain and italic-serif segments. */
export function parseAccentText(input: string): AccentSegment[] {
  const segments: AccentSegment[] = [];
  const regex = /\*([^*]+)\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: input.slice(lastIndex, match.index), accent: false });
    }
    segments.push({ text: match[1], accent: true });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({ text: input.slice(lastIndex), accent: false });
  }

  return segments;
}
