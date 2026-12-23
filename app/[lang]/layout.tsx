import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PERSO_LANGS, getPersoDictionary, isPersoLang } from "@/lib/personnel-content";
import { SetHtmlLang } from "@/components/layout/SetHtmlLang";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { PersoHeader } from "@/components/personnel/PersoHeader";
import { PersoIntro } from "@/components/personnel/PersoIntro";
import "@/components/personnel/personnel.css";

export function generateStaticParams() {
  return PERSO_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: { lang: string } }): Promise<Metadata> {
  if (!isPersoLang(params.lang)) return {};
  const dict = getPersoDictionary(params.lang);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: { languages: { fr: "/fr/", en: "/en/" } },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      locale: params.lang === "fr" ? "fr_FR" : "en_US",
      images: [
        {
          url: "https://paul-kombetto1.github.io/portfolio/media/personnel/portrait-nb.webp",
          alt: dict.hero.portrait.alt,
        },
      ],
      type: "website",
    },
  };
}

export default function LangLayout({ children, params }: { children: React.ReactNode; params: { lang: string } }) {
  if (!isPersoLang(params.lang)) notFound();
  const dict = getPersoDictionary(params.lang);
  return (
    <div className="pp-root min-h-screen">
      <SetHtmlLang lang={params.lang} />
      <PersoIntro splash={dict.splash} name={dict.hero.name} />
      <MotionProvider />
      <PersoHeader nav={dict.nav} lang={params.lang} />
      <main id="main">{children}</main>
    </div>
  );
}
