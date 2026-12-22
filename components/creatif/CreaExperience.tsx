"use client";

import { useCallback, useMemo, useState } from "react";
import type { CreaDictionary, CreaLang } from "@/lib/creatif-types";
import type { CreaMedia } from "@/content/creatif/media";
import { CreaMotion } from "./CreaMotion";
import { CreaLoader } from "./CreaLoader";
import { CreaCursor } from "./CreaCursor";
import { CreaNav } from "./CreaNav";
import { CreaHero } from "./CreaHero";
import { CreaStats } from "./CreaStats";
import { CreaMethod } from "./CreaMethod";
import { CreaCaseStudies } from "./CreaCaseStudies";
import { CreaGallery } from "./CreaGallery";
import { CreaSkills } from "./CreaSkills";
import { CreaAbout } from "./CreaAbout";
import { CreaServices } from "./CreaServices";
import { CreaContact } from "./CreaContact";
import { CreaLightbox } from "./CreaLightbox";

type CreaExperienceProps = {
  lang: CreaLang;
  dict: CreaDictionary;
  galleryMedia: CreaMedia[];
  orbitMedia: CreaMedia[];
  portraitMedia?: CreaMedia;
};

type LightboxState = {
  items: CreaMedia[];
  index: number | null;
};

export function CreaExperience({
  lang,
  dict,
  galleryMedia,
  orbitMedia,
  portraitMedia,
}: CreaExperienceProps) {
  const [heroRevealReady, setHeroRevealReady] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxState>({ items: [], index: null });

  const mediaById = useMemo(
    () => new Map<string, CreaMedia>(galleryMedia.map((m) => [m.id, m])),
    [galleryMedia],
  );

  const handleLoaderDone = useCallback(() => {
    setHeroRevealReady(true);
  }, []);

  const handleOpenLightbox = useCallback((items: CreaMedia[], startIndex: number) => {
    setLightbox({ items, index: startIndex });
  }, []);

  const handleSelectOrbitMedia = useCallback(
    (media: CreaMedia) => {
      const idx = orbitMedia.findIndex((m) => m.id === media.id);
      setLightbox({ items: orbitMedia, index: idx >= 0 ? idx : 0 });
    },
    [orbitMedia],
  );

  const handleCloseLightbox = useCallback(() => {
    setLightbox((prev) => ({ ...prev, index: null }));
  }, []);

  const handleChangeLightboxIndex = useCallback((nextIndex: number) => {
    setLightbox((prev) => ({ ...prev, index: nextIndex }));
  }, []);

  return (
    <>
      <CreaMotion />
      <CreaLoader brand={dict.nav.brand} onComplete={handleLoaderDone} />
      <CreaCursor />
      <CreaNav lang={lang} nav={dict.nav} />

      <main id="main" className="relative z-10">
        <CreaHero
          lang={lang}
          dict={dict}
          orbitMedia={orbitMedia}
          portraitMedia={portraitMedia}
          revealReady={heroRevealReady}
          onSelectMedia={handleSelectOrbitMedia}
        />
        <CreaStats stats={dict.stats} />
        <CreaMethod method={dict.method} />
        <CreaCaseStudies
          lang={lang}
          dict={dict}
          mediaById={mediaById}
          onOpenLightbox={handleOpenLightbox}
        />
        <CreaGallery
          lang={lang}
          dict={dict}
          media={galleryMedia}
          onOpenLightbox={handleOpenLightbox}
        />
        <CreaSkills skills={dict.skills} />
        <CreaAbout
          about={dict.about}
          portraitAlt={dict.hero.portraitAlt}
          portraitMedia={portraitMedia}
        />
        <CreaServices services={dict.services} />
        <CreaContact contact={dict.contact} />
      </main>

      <CreaLightbox
        lang={lang}
        dict={dict}
        items={lightbox.items}
        activeIndex={lightbox.index}
        onClose={handleCloseLightbox}
        onChangeIndex={handleChangeLightboxIndex}
      />
    </>
  );
}
