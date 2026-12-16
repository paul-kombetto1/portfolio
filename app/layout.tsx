import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Fonts are self-hosted (app/fonts) so the build never depends on Google Fonts being reachable.
const display = localFont({
  src: "./fonts/archivo.woff2",
  variable: "--font-display",
  weight: "100 900",
  display: "swap",
});

const sans = localFont({
  src: "./fonts/manrope.woff2",
  variable: "--font-sans",
  weight: "200 800",
  display: "swap",
});

const mono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  variable: "--font-mono",
  weight: "100 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://paul-kombetto1.github.io/portfolio/"),
  title: "Paul KOMBETTO",
};

// Hide reveal targets before first paint; give up after 4 s if the motion script never runs.
const MOTION_BOOT = `(function(){var d=document.documentElement;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("js-motion");setTimeout(function(){if(!d.classList.contains("motion-ready"))d.classList.remove("js-motion")},4000)})();`;

export const viewport: Viewport = {
  themeColor: "#06070A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
