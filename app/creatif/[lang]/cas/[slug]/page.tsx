import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CREA_LANGS,
  getCaseBySlug,
  getCaseSlugs,
  getCreaDictionary,
  getMediaById,
  getOrgMedia,
  isCreaLang,
} from "@/lib/creatif-content";
import { CreaCaseDetail } from "@/components/creatif/CreaCaseDetail";

export function generateStaticParams() {
  const slugs = getCaseSlugs();
  return CREA_LANGS.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string; slug: string };
}): Promise<Metadata> {
  if (!isCreaLang(params.lang)) return {};
  const dict = getCreaDictionary(params.lang);
  const found = getCaseBySlug(params.lang, params.slug);
  if (!found) return {};

  const title = `${found.item.title} · ${dict.meta.title}`;
  const cover = getMediaById(found.item.coverIds[0]);

  return {
    title,
    description: found.item.summary,
    alternates: {
      languages: {
        fr: `/creatif/fr/cas/${params.slug}/`,
        en: `/creatif/en/cas/${params.slug}/`,
      },
    },
    openGraph: {
      title,
      description: found.item.summary,
      locale: params.lang === "fr" ? "fr_FR" : "en_US",
      images: cover
        ? [
            {
              url: `https://paul-kombetto1.github.io/portfolio${cover.full}`,
              width: cover.width,
              height: cover.height,
              alt: found.item.title,
            },
          ]
        : undefined,
      type: "article",
    },
  };
}

export default function CreatifCaseDetailPage({
  params,
}: {
  params: { lang: string; slug: string };
}) {
  if (!isCreaLang(params.lang)) notFound();

  const dict = getCreaDictionary(params.lang);
  const found = getCaseBySlug(params.lang, params.slug);
  if (!found) notFound();

  const { images, videos } = getOrgMedia(found.item.org);

  return (
    <CreaCaseDetail
      lang={params.lang}
      dict={dict}
      item={found.item}
      caseIndex={found.index}
      nextCase={found.next}
      images={images}
      videos={videos}
    />
  );
}
