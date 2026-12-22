import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync, spawnSync } from "node:child_process";
import sharp from "sharp";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const SOURCES_PATH = path.join(ROOT, "content", "creatif", "media-sources.json");
const OUT_DIR = path.join(ROOT, "public", "media", "creatif");
const MANIFEST_PATH = path.join(ROOT, "content", "creatif", "media.ts");

function fileExistsNonEmpty(filePath) {
  try {
    const stat = fs.statSync(filePath);
    return stat.isFile() && stat.size > 0;
  } catch {
    return false;
  }
}

function extractVideoPosterPng(srcPath, timestamp) {
  const res = spawnSync(
    "ffmpeg",
    [
      "-hide_banner",
      "-loglevel",
      "error",
      "-ss",
      timestamp,
      "-i",
      srcPath,
      "-frames:v",
      "1",
      "-f",
      "image2pipe",
      "-vcodec",
      "png",
      "pipe:1",
    ],
    { maxBuffer: 32 * 1024 * 1024 },
  );

  if (res.error) {
    throw res.error;
  }
  if (res.status === 0 && res.stdout && res.stdout.length > 0) {
    return res.stdout;
  }
  return null;
}

async function processPortrait(entry, counters) {
  const out1200 = path.join(OUT_DIR, "portrait-1200.webp");
  const out700 = path.join(OUT_DIR, "portrait-700.webp");

  if (!fileExistsNonEmpty(out1200)) {
    await sharp(entry.src)
      .rotate()
      .resize(1200, 1200, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 86 })
      .toFile(out1200);
    counters.generated += 1;
  } else {
    counters.skipped += 1;
  }

  if (!fileExistsNonEmpty(out700)) {
    await sharp(entry.src)
      .rotate()
      .resize(700, 700, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(out700);
    counters.generated += 1;
  } else {
    counters.skipped += 1;
  }

  const meta = await sharp(out1200).metadata();

  return {
    id: entry.id,
    org: entry.org,
    year: entry.year,
    cat: entry.cat,
    kind: "image",
    thumb: "/media/creatif/portrait-700.webp",
    full: "/media/creatif/portrait-1200.webp",
    width: meta.width ?? 1200,
    height: meta.height ?? 1200,
  };
}

async function processImage(entry, counters) {
  const out480 = path.join(OUT_DIR, `${entry.id}-480.webp`);
  const out1440 = path.join(OUT_DIR, `${entry.id}-1440.webp`);

  if (!fileExistsNonEmpty(out480)) {
    await sharp(entry.src)
      .rotate()
      .resize(480, 480, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 76 })
      .toFile(out480);
    counters.generated += 1;
  } else {
    counters.skipped += 1;
  }

  if (!fileExistsNonEmpty(out1440)) {
    await sharp(entry.src)
      .rotate()
      .resize(1440, 1440, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(out1440);
    counters.generated += 1;
  } else {
    counters.skipped += 1;
  }

  const meta = await sharp(out1440).metadata();

  return {
    id: entry.id,
    org: entry.org,
    year: entry.year,
    cat: entry.cat,
    kind: "image",
    thumb: `/media/creatif/${entry.id}-480.webp`,
    full: `/media/creatif/${entry.id}-1440.webp`,
    width: meta.width ?? 1080,
    height: meta.height ?? 1080,
  };
}

async function processVideo(entry, counters) {
  const outMp4 = path.join(OUT_DIR, `${entry.id}.mp4`);
  const outPoster = path.join(OUT_DIR, `${entry.id}-poster.webp`);

  if (!fileExistsNonEmpty(outMp4)) {
    const scaleFilter =
      "scale='if(gte(iw,ih),trunc(min(720,iw)/2)*2,-2)':'if(gte(iw,ih),-2,trunc(min(720,ih)/2)*2)'";
    execFileSync(
      "ffmpeg",
      [
        "-hide_banner",
        "-loglevel",
        "error",
        "-y",
        "-i",
        entry.src,
        "-map",
        "0:v:0",
        "-map",
        "0:a?",
        "-vf",
        scaleFilter,
        "-c:v",
        "libx264",
        "-pix_fmt",
        "yuv420p",
        "-crf",
        "28",
        "-preset",
        "veryfast",
        "-movflags",
        "+faststart",
        "-c:a",
        "aac",
        "-b:a",
        "96k",
        outMp4,
      ],
      { stdio: "inherit" },
    );
    counters.generated += 1;
  } else {
    counters.skipped += 1;
  }

  if (!fileExistsNonEmpty(outPoster)) {
    let pngBuf = extractVideoPosterPng(entry.src, "00:00:01");
    if (!pngBuf) {
      pngBuf = extractVideoPosterPng(entry.src, "00:00:00");
    }
    if (!pngBuf) {
      throw new Error(`Unable to extract poster frame from video: ${entry.src}`);
    }
    await sharp(pngBuf)
      .resize(720, 720, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(outPoster);
    counters.generated += 1;
  } else {
    counters.skipped += 1;
  }

  const meta = await sharp(outPoster).metadata();

  return {
    id: entry.id,
    org: entry.org,
    year: entry.year,
    cat: entry.cat,
    kind: "video",
    thumb: `/media/creatif/${entry.id}-poster.webp`,
    full: `/media/creatif/${entry.id}-poster.webp`,
    width: meta.width ?? 720,
    height: meta.height ?? 720,
    video: `/media/creatif/${entry.id}.mp4`,
    poster: `/media/creatif/${entry.id}-poster.webp`,
  };
}

function buildManifestSource(items) {
  const json = JSON.stringify(items, null, 2);
  return `// Auto-generated by scripts/creatif-media.mjs. Do not edit manually.
import type { CreaCategory, CreaOrgId } from "@/lib/creatif-types";

export type CreaMediaOrg = CreaOrgId | "paul";
export type CreaMediaCategory = CreaCategory | "portrait";

export type CreaMedia = {
  id: string;
  org: CreaMediaOrg;
  year: number;
  cat: CreaMediaCategory;
  kind: "image" | "video";
  thumb: string;
  full: string;
  width: number;
  height: number;
  video?: string;
  poster?: string;
};

export const CREA_MEDIA: CreaMedia[] = ${json};
`;
}

async function main() {
  if (!fs.existsSync(SOURCES_PATH)) {
    throw new Error(`Missing media sources file: ${SOURCES_PATH}`);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const sources = JSON.parse(fs.readFileSync(SOURCES_PATH, "utf8"));
  const counters = { generated: 0, skipped: 0 };
  const manifest = [];

  for (let i = 0; i < sources.length; i += 1) {
    const entry = sources[i];
    if (!fs.existsSync(entry.src)) {
      throw new Error(`Source file missing for "${entry.id}": ${entry.src}`);
    }

    const prefix = `[${String(i + 1).padStart(2, "0")}/${sources.length}] ${entry.id}`;
    process.stdout.write(`${prefix} ... `);

    let item;
    if (entry.id === "portrait") {
      item = await processPortrait(entry, counters);
    } else if (entry.kind === "video") {
      item = await processVideo(entry, counters);
    } else {
      item = await processImage(entry, counters);
    }

    manifest.push(item);
    process.stdout.write(`ok (${item.width}x${item.height})\n`);
  }

  fs.writeFileSync(MANIFEST_PATH, buildManifestSource(manifest), "utf8");

  console.log(
    `\nDone: ${manifest.length}/${sources.length} entries written to content/creatif/media.ts ` +
      `(${counters.generated} files generated, ${counters.skipped} skipped).`,
  );
}

main().catch((err) => {
  console.error("\n[creatif-media] Error:", err instanceof Error ? err.message : err);
  process.exit(1);
});
