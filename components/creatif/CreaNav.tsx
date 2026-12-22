"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import type { CreaDictionary, CreaLang } from "@/lib/creatif-types";
import { asset } from "@/lib/asset";
import { pauseCreaScroll, scrollCreaToHash } from "./crea-scroll-store";

type CreaNavProps = {
  lang: CreaLang;
  nav: CreaDictionary["nav"];
};

export function CreaNav({ lang, nav }: CreaNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  const otherLang: CreaLang = lang === "fr" ? "en" : "fr";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = nav.links
      .map((item) => item.href.replace(/^#/, ""))
      .filter(Boolean);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [nav.links]);

  useEffect(() => {
    pauseCreaScroll(menuOpen);
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      pauseCreaScroll(false);
    };
  }, [menuOpen]);

  const handleLangSwitch = (target: CreaLang, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const currentHash = window.location.hash || activeHref || "";
    const targetUrl = asset(`/creatif/${target}/${currentHash}`);
    window.location.assign(targetUrl);
  };

  const handleMobileNavClick = (href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMenuOpen(false);
    window.setTimeout(() => {
      scrollCreaToHash(href);
      window.history.replaceState(null, "", href);
    }, 180);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-[#E2E8F0] bg-white/90 shadow-[0_6px_28px_-18px_rgba(15,23,42,0.18)] backdrop-blur-md"
            : "border-b border-transparent bg-white/75 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="group inline-flex items-center gap-2.5 text-[#0F172A] transition-colors hover:text-[#2563EB]"
          >
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#2563EB] transition-transform duration-300 group-hover:scale-125" />
            <span className="crea-display text-sm font-extrabold tracking-tight sm:text-base">
              {nav.brand}
            </span>
          </a>

          <nav aria-label="Navigation" className="hidden items-center gap-1 lg:flex">
            {nav.links.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#EFF6FF] text-[#2563EB]"
                      : "text-[#475569] hover:bg-[#EFF6FF]/70 hover:text-[#0F172A]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <div
              role="group"
              aria-label={nav.langLabel}
              className="crea-mono inline-flex items-center rounded-full border border-[#E2E8F0] bg-white p-0.5 text-[11px] font-semibold"
            >
              {(["fr", "en"] as CreaLang[]).map((code) => {
                const current = code === lang;
                if (current) {
                  return (
                    <span
                      key={code}
                      aria-current="page"
                      className="rounded-full bg-[#2563EB] px-2.5 py-1 uppercase text-white"
                    >
                      {code}
                    </span>
                  );
                }
                return (
                  <a
                    key={code}
                    href={asset(`/creatif/${code}/`)}
                    onClick={(e) => handleLangSwitch(code, e)}
                    className="rounded-full px-2.5 py-1 uppercase text-[#475569] transition-colors hover:text-[#2563EB]"
                  >
                    {code}
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? nav.closeLabel : nav.menuLabel}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="crea-mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="crea-grid-bg fixed inset-0 z-40 flex flex-col justify-between bg-white px-6 pb-10 pt-24 lg:hidden"
          >
            <nav aria-label="Menu mobile" className="flex flex-col gap-3">
              {nav.links.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleMobileNavClick(link.href, e)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.3 }}
                  className="group flex items-baseline gap-4 border-b border-[#E2E8F0] py-3.5"
                >
                  <span className="crea-mono text-xs font-semibold text-[#2563EB]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="crea-display text-3xl font-extrabold text-[#0F172A] transition-colors group-hover:text-[#2563EB]">
                    {link.label}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-5">
              <span className="crea-mono text-xs uppercase tracking-widest text-[#475569]">
                {nav.langLabel}
              </span>
              <a
                href={asset(`/creatif/${otherLang}/`)}
                onClick={(e) => handleLangSwitch(otherLang, e)}
                className="crea-mono inline-flex items-center gap-2 rounded-full border border-[#2563EB] bg-[#EFF6FF] px-4 py-2 text-xs font-semibold uppercase text-[#2563EB]"
              >
                {otherLang.toUpperCase()} →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
