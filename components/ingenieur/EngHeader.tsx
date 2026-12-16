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
            ? "border-b border-[#E2E8F0] bg-white/80 backdrop-blur-md"
            : "border-b border-transparent bg-white/65 backdrop-blur-sm"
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
            className="group inline-flex shrink-0 items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B3F] sm:text-sm"
          >
            <span
              className="h-2 w-2 rounded-full bg-[#2563EB] transition-transform group-hover:scale-125"
              aria-hidden="true"
            />
            <span>{nav.brand}</span>
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-6 lg:flex">
            {nav.links.map((link) => (
              <Link
                key={link.href}
                href={`/ingenieur/${lang}/${link.href}`}
                onClick={(e) => handleAnchorClick(e, link.href)}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#475569] transition-colors hover:text-[#2563EB]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <div
              role="group"
              aria-label={nav.langLabel}
              className="inline-flex items-center border border-[#CBD5E1] bg-[#F5F8FF] p-0.5 font-mono text-[11px]"
            >
              {ENG_LANGS.map((target) => {
                const active = target === lang;
                return (
                  <Link
                    key={target}
                    href={switchLangPath(pathname, target)}
                    aria-current={active ? "page" : undefined}
                    className={`px-2 py-1 uppercase transition-colors ${
                      active
                        ? "bg-[#2563EB] font-semibold text-white"
                        : "text-[#475569] hover:text-[#0B1B3F]"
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
              className="inline-flex items-center gap-1.5 border border-[#2563EB] bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#2563EB] transition-colors hover:bg-[#2563EB] hover:text-white"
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
            className="inline-flex items-center gap-2 border border-[#CBD5E1] bg-white px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#0B1B3F] transition-colors hover:border-[#2563EB] lg:hidden"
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
          className="fixed inset-0 z-40 flex flex-col justify-between bg-white px-6 pb-10 pt-24 lg:hidden"
        >
          <nav className="flex flex-col gap-4">
            {nav.links.map((link, idx) => (
              <Link
                key={link.href}
                href={`/ingenieur/${lang}/${link.href}`}
                onClick={(e) => handleAnchorClick(e, link.href)}
                className="group flex items-baseline gap-4 border-b border-[#E2E8F0] pb-3"
              >
                <span className="font-mono text-xs text-[#2563EB]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-3xl font-bold tracking-[-0.03em] text-[#0B1B3F] transition-colors group-hover:text-[#2563EB]">
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-6">
            <div
              role="group"
              aria-label={nav.langLabel}
              className="inline-flex border border-[#CBD5E1] bg-[#F5F8FF] p-1 font-mono text-xs"
            >
              {ENG_LANGS.map((target) => {
                const active = target === lang;
                return (
                  <Link
                    key={target}
                    href={switchLangPath(pathname, target)}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`px-3 py-1.5 uppercase transition-colors ${
                      active
                        ? "bg-[#2563EB] font-semibold text-white"
                        : "text-[#475569] hover:text-[#0B1B3F]"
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
              className="inline-flex items-center gap-2 border border-[#2563EB] bg-white px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#2563EB] transition-colors hover:bg-[#2563EB] hover:text-white"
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
