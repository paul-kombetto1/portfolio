"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { PersoDictionary, PersoLang } from "@/lib/personnel-types";

export function PersoHeader({ nav, lang }: { nav: PersoDictionary["nav"]; lang: PersoLang }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const other: PersoLang = lang === "fr" ? "en" : "fr";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const langSwitch = (
    <div className="pp-lang" role="group" aria-label={nav.langLabel}>
      {(["fr", "en"] as PersoLang[]).map((l) =>
        l === lang ? (
          <span key={l} aria-current="true">
            {l.toUpperCase()}
          </span>
        ) : (
          <Link key={l} href={`/${other}/`} hrefLang={other} lang={other}>
            {l.toUpperCase()}
          </Link>
        )
      )}
    </div>
  );

  return (
    <header className="pp-header pp-dark" data-scrolled={scrolled}>
      <div className="pp-wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="pp-brand">
          {nav.brand}
          <span className="pp-brand-dot" aria-hidden="true" />
        </a>
        <nav aria-label={nav.menuLabel} className="hidden items-center gap-6 lg:flex">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href} className="pp-navlink">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {langSwitch}
          <button
            type="button"
            className="pp-btn-ghost inline-flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
            aria-label={nav.menuLabel}
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="pp-sheet pp-dark lg:hidden" role="dialog" aria-modal="true" aria-label={nav.menuLabel}>
          <div className="pp-wrap flex h-16 items-center justify-between">
            <span className="pp-brand">
              {nav.brand}
              <span className="pp-brand-dot" aria-hidden="true" />
            </span>
            <button
              type="button"
              className="pp-btn-ghost inline-flex h-10 w-10 items-center justify-center rounded-full"
              aria-label={nav.closeLabel}
              onClick={() => setOpen(false)}
              autoFocus
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <nav aria-label={nav.menuLabel} className="pp-wrap flex flex-1 flex-col justify-center gap-5 pb-16">
            {nav.links.map((l, i) => (
              <a key={l.href} href={l.href} className="pp-sheet-link" onClick={() => setOpen(false)}>
                <span className="pp-mono mr-3 align-middle text-sm text-[var(--pp-blue)]">{String(i + 1).padStart(2, "0")}</span>
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
