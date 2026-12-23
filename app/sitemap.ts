import type { MetadataRoute } from "next";
import { PERSO_LANGS } from "@/lib/personnel-content";
import { CREA_LANGS, getCaseSlugs } from "@/lib/creatif-content";

const BASE_URL = "https://paul-kombetto1.github.io/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const homeUrls = [{ url: `${BASE_URL}/` }, ...PERSO_LANGS.map((lang) => ({ url: `${BASE_URL}/${lang}/` }))];

  const ingenieurUrls = ["fr", "en"].map((lang) => ({ url: `${BASE_URL}/ingenieur/${lang}/` }));

  const creatifCaseUrls = CREA_LANGS.flatMap((lang) =>
    getCaseSlugs().map((slug) => ({
      url: `${BASE_URL}/creatif/${lang}/cas/${slug}/`,
    })),
  );

  return [
    ...homeUrls,
    ...ingenieurUrls,
    { url: `${BASE_URL}/creatif/fr/` },
    { url: `${BASE_URL}/creatif/en/` },
    ...creatifCaseUrls,
  ];
}
