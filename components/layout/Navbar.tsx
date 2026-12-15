"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import type { HomeContent, Lang, Navigation } from "@/lib/types";
import { withLang } from "@/lib/navigation";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import { ExploreOverlay } from "@/components/layout/ExploreOverlay";

const SECTIONS: Record<Lang, { id: string; label: string }[]> = {
  fr: [
    { id: "about", label: "À propos" },
    { id: "work", label: "Projets" },
    { id: "engagement", label: "Engagement" },
    { id: "expertise", label: "Expertise" },
    { id: "journey", label: "Parcours" },
    { id: "contact", label: "Contact" },
  ],
  en: [
    { id: "about", label: "About" },
    { id: "work", label: "Work" },
    { id: "engagement", label: "Engagement" },
    { id: "expertise", label: "Expertise" },
    { id: "journey", label: "Journey" },
    { id: "contact", label: "Contact" },
  ],
};

export function Navbar({ lang, nav, home }: { lang: Lang; nav: Navigation; home: HomeContent }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const pathname = usePathname();
  const isHome = pathname === `/${lang}` || pathname === `/${lang}/`;
  const sections = SECTIONS[lang];

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section in view (home only).
  useEffect(() => {
    if (!isHome) {
      setActive(null);
      return;
    }
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome, sections]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled ? "border-b border-white/[0.07] bg-paper/70 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-6 px-6 sm:px-8 lg:px-12">
          <Link href={withLang(lang, "/")} className="group flex items-center gap-3" aria-label={nav.brand}>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 font-display text-sm font-bold tracking-tight text-ink-900 transition-colors group-hover:border-signal/60">
              P<span className="text-signal">K</span>
            </span>
            <span className="hidden font-display text-[15px] font-semibold tracking-tight text-ink-900 sm:inline">
              {nav.brand}
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Sections">
            {sections.map((s) => (
              <Link
                key={s.id}
                href={withLang(lang, `/#${s.id}`)}
                className={`relative rounded-full px-3 py-1.5 text-[13px] transition-colors ${
                  active === s.id ? "text-ink-900" : "text-ink-400 hover:text-ink-800"
                }`}
              >
                {s.label}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-signal to-blue-500 transition-opacity ${
                    active === s.id ? "opacity-100" : "opacity-0"
                  }`}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <span className="hidden items-center gap-2 rounded-full border border-signal/25 bg-signal/[0.06] px-3 py-1.5 text-xs text-ink-700 xl:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-signal" />
              {home.hero.availability}
            </span>
            <div className="hidden sm:block">
              <LanguageSwitch lang={lang} label={nav.languageLabel} />
            </div>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-ink-800 transition-colors hover:border-white/40"
              aria-haspopup="dialog"
              aria-expanded={open}
            >
              <Menu size={16} />
              {nav.exploreLabel}
            </button>
          </div>
        </div>
      </header>

      <ExploreOverlay open={open} onClose={() => setOpen(false)} lang={lang} nav={nav} sections={sections} />
    </>
  );
}
