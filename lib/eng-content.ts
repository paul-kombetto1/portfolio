import type { Lang } from "@/lib/types";
import type { EngDictionary, EngProject, ProjectFamily } from "@/lib/eng-types";
import fr from "@/content/ingenieur/fr";
import en from "@/content/ingenieur/en";

export const ENG_LANGS: Lang[] = ["fr", "en"];

const DICTIONARIES: Record<Lang, EngDictionary> = {
  fr,
  en,
};

const FAMILY_PREFIX: Record<ProjectFamily, string> = {
  iot: "IOT",
  ai: "AI",
  dev: "DEV",
  auto: "AUTO",
};

export function isEngLang(lang: string): lang is Lang {
  return ENG_LANGS.includes(lang as Lang);
}

export function getEngDictionary(lang: Lang): EngDictionary {
  return DICTIONARIES[lang];
}

export function getProjects(lang: Lang): EngProject[] {
  return DICTIONARIES[lang].projects.items;
}

export function getProject(lang: Lang, slug: string): EngProject | undefined {
  return DICTIONARIES[lang].projects.items.find((item) => item.slug === slug);
}

export function projectRef(project: EngProject, items: EngProject[]): string {
  const sameFamily = items.filter((item) => item.family === project.family);
  const index = sameFamily.findIndex((item) => item.slug === project.slug);
  const seq = index >= 0 ? index + 1 : 1;
  return `${FAMILY_PREFIX[project.family]}-${String(seq).padStart(2, "0")}`;
}
