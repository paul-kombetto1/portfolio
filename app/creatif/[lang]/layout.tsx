import type { Metadata } from "next";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import { CREA_LANGS, getCreaDictionary, isCreaLang } from "@/lib/creatif-content";
import { SetHtmlLang } from "@/components/layout/SetHtmlLang";
import "@/components/creatif/creatif.css";

const syne = localFont({
  src: [
    { path: "../../fonts/syne-700.woff2", weight: "700", style: "normal" },
    { path: "../../fonts/syne-800.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-crea-display",
  display: "swap",
});

const plusJakartaSans = localFont({
  src: "../../fonts/plus-jakarta-sans.woff2",
  weight: "200 800",
  variable: "--font-crea-sans",
  display: "swap",
});

const instrumentSerifItalic = localFont({
  src: "../../fonts/instrument-serif-italic.woff2",
  weight: "400",
  style: "italic",
  variable: "--font-crea-serif",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../../fonts/jetbrains-mono.woff2",
  weight: "100 800",
  variable: "--font-crea-mono",
  display: "swap",
});

export function generateStaticParams() {
  return CREA_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  if (!isCreaLang(params.lang)) return {};
  const dict = getCreaDictionary(params.lang);

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      languages: {
        fr: "/creatif/fr/",
        en: "/creatif/en/",
      },
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      locale: params.lang === "fr" ? "fr_FR" : "en_US",
      images: [
        {
          url: "https://paul-kombetto1.github.io/portfolio/media/creatif/portrait-1200.webp",
          width: 1200,
          height: 1200,
          alt: dict.hero.portraitAlt,
        },
      ],
      type: "website",
    },
  };
}

export default function CreatifLangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  if (!isCreaLang(params.lang)) notFound();

  return (
    <div
      className={`crea-root min-h-screen bg-white text-[#475569] ${syne.variable} ${plusJakartaSans.variable} ${instrumentSerifItalic.variable} ${jetbrainsMono.variable}`}
    >
      <SetHtmlLang lang={params.lang} />
      {children}
    </div>
  );
}
