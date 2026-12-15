import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANGS, getDictionary, isLang } from "@/lib/content";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SetHtmlLang } from "@/components/layout/SetHtmlLang";
import { Background } from "@/components/three/Background";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SoundToggle } from "@/components/home/SoundToggle";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  if (!isLang(params.lang)) return {};
  const dict = getDictionary(params.lang);
  return {
    title: `${dict.meta.title} · ${dict.profile.name}`,
    description: dict.meta.description,
    alternates: {
      languages: { fr: "/fr", en: "/en" },
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      locale: params.lang === "fr" ? "fr_FR" : "en_US",
      images: [
        {
          url: "https://paul-kombetto1.github.io/portfolio/media/main/paul-portrait-close.jpg",
          width: 760,
          height: 950,
          alt: "Paul KOMBETTO",
        },
      ],
      type: "website",
    },
  };
}

export default function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  if (!isLang(params.lang)) notFound();
  const dict = getDictionary(params.lang);

  return (
    <>
      <SetHtmlLang lang={params.lang} />
      <Background />
      <MotionProvider />
      <Navbar lang={params.lang} nav={dict.nav} home={dict.home} />
      <main id="main" className="relative z-10">
        {children}
      </main>
      <Footer lang={params.lang} nav={dict.nav} profile={dict.profile} tagline={dict.footer.tagline} rights={dict.footer.rights} />
      <SoundToggle label={dict.home.hero.soundLabel} playingLabel={dict.home.hero.soundPlayingLabel} />
    </>
  );
}
