import { notFound } from "next/navigation";
import {
  CREA_LANGS,
  getCreaDictionary,
  getGalleryMedia,
  getOrbitMedia,
  getPortraitMedia,
  isCreaLang,
} from "@/lib/creatif-content";
import { CreaExperience } from "@/components/creatif/CreaExperience";

export function generateStaticParams() {
  return CREA_LANGS.map((lang) => ({ lang }));
}

export default function CreatifLangPage({ params }: { params: { lang: string } }) {
  if (!isCreaLang(params.lang)) notFound();

  const dict = getCreaDictionary(params.lang);
  const galleryMedia = getGalleryMedia();
  const orbitMedia = getOrbitMedia();
  const portraitMedia = getPortraitMedia();

  return (
    <CreaExperience
      lang={params.lang}
      dict={dict}
      galleryMedia={galleryMedia}
      orbitMedia={orbitMedia}
      portraitMedia={portraitMedia}
    />
  );
}
