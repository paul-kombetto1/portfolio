"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import type { Lang } from "@/lib/types";
import type { EngDictionary } from "@/lib/eng-types";
import { ENG_LANGS } from "@/lib/eng-content";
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

function splitBrand(brand: string): { main: string; sub: string | null } {
  const slashIdx = brand.indexOf("/");
  if (slashIdx === -1) return { main: brand, sub: null };
  return { main: brand.slice(0, slashIdx), sub: brand.slice(slashIdx) };
}

export function EngHeader({ lang, nav }: EngHeaderProps) {
  const pathname = usePathname() ?? `/ingenieur/${lang}/`;
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === `/ingenieur/${lang}` || pathname === `/ingenieur/${lang}/`;
  const brandParts = splitBrand(nav.brand);
  const contactLink = nav.links.find((link) => link.href === "#contact");
  const centerLinks = nav.links.filter((link) => link.href !== "#contact");

  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      if (y < 140) {
        setActiveId(null);
      }
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      setProgress(ratio);
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setActiveId(null);
      return;
    }

    const sectionIds = nav.links
      .map((l) => l.href.replace(/^#/, ""))
      .filter(Boolean);

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -58% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome, nav.links]);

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
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[#2563EB] transition-transform duration-75 motion-reduce:transition-none"
        style={{ transform: `scaleX(${progress})` }}
      />

      <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
        <div className="mx-auto mt-3 max-w-content px-5 sm:px-8 lg:px-12">
          <div
            className={`pointer-events-auto flex h-14 items-center justify-between gap-4 rounded-full border border-[#E6EBF2] px-3 pl-5 backdrop-blur-xl transition-all duration-300 ${scrolled || menuOpen
                ? "bg-white/95 shadow-[0_12px_32px_-12px_rgba(10,22,51,0.12)]"
                : "bg-white/80 shadow-[0_4px_20px_-8px_rgba(10,22,51,0.06)]"
              }`}
          >
            <Link
              href={`/ingenieur/${lang}/`}
              onClick={(e) => {
                setMenuOpen(false);
                if (isHome) {
                  e.preventDefault();
                  scrollToHash("#top");
                  window.history.replaceState(null, "", "#top");
                }
              }}
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-full font-eng text-[15px] font-semibold tracking-[-0.02em] text-[#0A1633] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <span
                className="h-2 w-2 rounded-full bg-[#2563EB] transition-transform group-hover:scale-125"
                aria-hidden="true"
              />
              <span>
                {brandParts.main}
                {brandParts.sub ? (
                  <span className="font-normal text-[#64748B]">{brandParts.sub}</span>
                ) : null}
              </span>
            </Link>

            <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
              {centerLinks.map((link) => {
                const targetId = link.href.replace(/^#/, "");
                const isActive = isHome && activeId === targetId;
                return (
                  <Link
                    key={link.href}
                    href={`/ingenieur/${lang}/${link.href}`}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    aria-current={isActive ? "location" : undefined}
                    className={`rounded-full px-3.5 py-1.5 font-sans text-[14px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${isActive
                        ? "bg-[#F1F5F9] font-medium text-[#0A1633]"
                        : "text-[#475569] hover:text-[#0A1633]"
                      }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden items-center gap-2.5 lg:flex">
              <div
                role="group"
                aria-label={nav.langLabel}
                className="inline-flex items-center rounded-full border border-[#E6EBF2] bg-[#F7F9FC] p-0.5 text-xs"
              >
                {ENG_LANGS.map((target) => {
                  const active = target === lang;
                  return (
                    <Link
                      key={target}
                      href={switchLangPath(pathname, target)}
                      aria-current={active ? "page" : undefined}
                      className={`rounded-full px-2.5 py-1 font-medium uppercase transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${active
                          ? "bg-white text-[#0A1633] shadow-[0_1px_2px_rgba(10,22,51,0.06)]"
                          : "text-[#64748B] hover:text-[#0A1633]"
                        }`}
                    >
                      {target}
                    </Link>
                  );
                })}
              </div>

              {contactLink ? (
                <Link
                  href={`/ingenieur/${lang}/${contactLink.href}`}
                  onClick={(e) => handleAnchorClick(e, contactLink.href)}
                  className="rounded-full bg-[#2563EB] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_6px_16px_-4px_rgba(37,99,235,0.4)] transition-colors hover:bg-[#1D4ED8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  {contactLink.label}
                </Link>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="eng-mobile-menu"
              aria-label={menuOpen ? nav.closeLabel : nav.menuLabel}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6EBF2] bg-white text-[#0A1633] transition-colors hover:border-[#D5DEEA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] lg:hidden"
            >
              {menuOpen ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
            </button>
          </div>

          {menuOpen ? (
            <div
              id="eng-mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label={nav.menuLabel}
              className="pointer-events-auto mt-3 rounded-3xl border border-[#E6EBF2] bg-white p-6 shadow-[0_24px_48px_-24px_rgba(30,58,138,0.25)] lg:hidden"
            >
              <nav className="flex flex-col divide-y divide-[#E6EBF2]">
                {nav.links.map((link) => (
                  <Link
                    key={link.href}
                    href={`/ingenieur/${lang}/${link.href}`}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="py-3.5 font-eng text-2xl font-semibold tracking-[-0.03em] text-[#0A1633] transition-colors hover:text-[#2563EB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-6 flex items-center justify-between border-t border-[#E6EBF2] pt-5">
                <span className="text-sm text-[#64748B]">{nav.langLabel}</span>
                <div
                  role="group"
                  aria-label={nav.langLabel}
                  className="inline-flex rounded-full border border-[#E6EBF2] bg-[#F7F9FC] p-1 text-xs"
                >
                  {ENG_LANGS.map((target) => {
                    const active = target === lang;
                    return (
                      <Link
                        key={target}
                        href={switchLangPath(pathname, target)}
                        onClick={() => setMenuOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`rounded-full px-3.5 py-1.5 font-medium uppercase transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${active
                            ? "bg-white text-[#0A1633] shadow-[0_1px_2px_rgba(10,22,51,0.06)]"
                            : "text-[#64748B] hover:text-[#0A1633]"
                          }`}
                      >
                        {target}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </header>
    </>
  );
}
