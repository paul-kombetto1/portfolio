"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";
import type { Lang } from "@/lib/types";
import type { EngDictionary } from "@/lib/eng-types";
import { ENG_LANGS } from "@/lib/eng-content";
import { asset } from "@/lib/asset";
import { scrollToHash } from "@/components/motion/MotionProvider";

interface EngHeaderProps {
  lang: Lang;
  nav: EngDictionary["nav"];
}

function switchLangPath(pathname: string, targetLang: Lang): string {
  const match = pathname.match(/^\/ingenieur\/(?:fr|en)(\/.*)?$/);
  if (!match) return `/ingenieur/${targetLang}/`;
  const rest = match[1] ?? "/";
  return `/ingenieur/${targetLang}${rest.endsWith("/") ? rest : `${rest}/`}`;
}

export function EngHeader({ lang, nav }: EngHeaderProps) {
  const pathname = usePathname() ?? `/ingenieur/${lang}/`;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === `/ingenieur/${lang}` || pathname === `/ingenieur/${lang}/`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    setMenuOpen(false);
    if (isHome && hash.startsWith("#")) {
      e.preventDefault();
      scrollToHash(hash);
      window.history.replaceState(null, "", hash);
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || menuOpen
            ? "border-b border-white/10 bg-paper/85 backdrop-blur-md"
            : "border-b border-transparent bg-paper/35 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
          <Link
            href={`/ingenieur/${lang}/`}
            onClick={(e) => {
              setMenuOpen(false);
              if (isHome) {
                e.preventDefault();
                scrollToHash("#top");
                window.history.replaceState(null, "", `#top`);
              }
            }}
            className="group inline-flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-900 sm:text-sm"
          >
            <span className="h-2 w-2 rounded-full bg-signal transition-transform group-hover:scale-125" aria-hidden="true" />
            <span>{nav.brand}</span>
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-6 lg:flex">
            {nav.links.map((link) => (
              <Link
                key={link.href}
                href={`/ingenieur/${lang}/${link.href}`}
                onClick={(e) => handleAnchorClick(e, link.href)}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-500 transition-colors hover:text-signal"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <div
              role="group"
              aria-label={nav.langLabel}
              className="inline-flex items-center border border-white/15 bg-white/[0.03] p-0.5 font-mono text-[11px]"
            >
              {ENG_LANGS.map((target) => {
                const active = target === lang;
                return (
                  <Link
                    key={target}
                    href={switchLangPath(pathname, target)}
                    aria-current={active ? "page" : undefined}
                    className={`px-2 py-1 uppercase transition-colors ${
                      active ? "bg-signal text-paper font-semibold" : "text-ink-400 hover:text-ink-900"
                    }`}
                  >
                    {target}
                  </Link>
                );
              })}
            </div>

            <a
              href={asset("/media/documents/cv.pdf")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-signal/40 bg-signal/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-signal-soft transition-colors hover:border-signal hover:bg-signal/20"
            >
              <span>{nav.cvLabel}</span>
              <Download size={13} aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="eng-mobile-menu"
            aria-label={menuOpen ? nav.closeLabel : nav.menuLabel}
            className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-ink-900 lg:hidden"
          >
            <span>{menuOpen ? nav.closeLabel : nav.menuLabel}</span>
            {menuOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
          </button>
        </div>
      </header>

      {menuOpen ? (
        <div
          id="eng-mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={nav.menuLabel}
          className="fixed inset-0 z-40 flex flex-col justify-between bg-paper/95 px-6 pb-10 pt-24 backdrop-blur-xl lg:hidden"
        >
          <nav className="flex flex-col gap-4">
            {nav.links.map((link, idx) => (
              <Link
                key={link.href}
                href={`/ingenieur/${lang}/${link.href}`}
                onClick={(e) => handleAnchorClick(e, link.href)}
                className="group flex items-baseline gap-4 border-b border-white/[0.07] pb-3"
              >
                <span className="font-mono text-xs text-signal">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-3xl font-bold tracking-[-0.03em] text-ink-900 transition-colors group-hover:text-signal">
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <div role="group" aria-label={nav.langLabel} className="inline-flex border border-white/15 bg-white/[0.03] p-1 font-mono text-xs">
              {ENG_LANGS.map((target) => {
                const active = target === lang;
                return (
                  <Link
                    key={target}
                    href={switchLangPath(pathname, target)}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`px-3 py-1.5 uppercase transition-colors ${
                      active ? "bg-signal font-semibold text-paper" : "text-ink-400 hover:text-ink-900"
                    }`}
                  >
                    {target}
                  </Link>
                );
              })}
            </div>

            <a
              href={asset("/media/documents/cv.pdf")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 border border-signal/40 bg-signal/15 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-signal-soft"
            >
              <span>{nav.cvLabel}</span>
              <Download size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
