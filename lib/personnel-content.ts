import type { PersoDictionary, PersoLang } from "@/lib/personnel-types";
import fr from "@/content/personnel/fr";
import en from "@/content/personnel/en";

export const PERSO_LANGS: PersoLang[] = ["fr", "en"];

export function isPersoLang(value: string): value is PersoLang {
  return value === "fr" || value === "en";
}

export function getPersoDictionary(lang: PersoLang): PersoDictionary {
  return lang === "en" ? en : fr;
}
