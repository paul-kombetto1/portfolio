import type { Metadata } from "next";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import { ENG_LANGS, getEngDictionary, isEngLang } from "@/lib/eng-content";
import { SetHtmlLang } from "@/components/layout/SetHtmlLang";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { EngHeader } from "@/components/ingenieur/EngHeader";
import { EngFooter } from "@/components/ingenieur/EngFooter";
import "@/components/ingenieur/ingenieur.css";

const interTight = localFont({
  src: "../../fonts/inter-tight.woff2",
  variable: "--font-eng-display",
  weight: "100 900",
  display: "swap",
});

const instrumentSerif = localFont({
  src: [
    { path: "../../fonts/instrument-serif.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-eng-serif",
  display: "swap",
});

export function generateStaticParams() {
  return ENG_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  if (!isEngLang(params.lang)) return {};
  const dict = getEngDictionary(params.lang);

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      languages: {
        fr: "/ingenieur/fr/",
        en: "/ingenieur/en/",
      },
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

export default function IngenieurLangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  if (!isEngLang(params.lang)) notFound();
  const dict = getEngDictionary(params.lang);

  return (
    <div
      className={`eng-light min-h-screen bg-[#F4F7FC] text-[#475569] ${interTight.variable} ${instrumentSerif.variable}`}
    >
      <SetHtmlLang lang={params.lang} />
      <MotionProvider />
      <EngHeader lang={params.lang} nav={dict.nav} />
      <main id="main" className="relative z-10 overflow-x-clip">
        {children}
      </main>
      <EngFooter lang={params.lang} footer={dict.footer} brand={dict.nav.brand} />
    </div>
  );
}
