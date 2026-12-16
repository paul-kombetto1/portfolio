"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Smooth scrolling (Lenis) + scroll-driven reveals (GSAP), re-armed on every route.
 *
 * Markup hooks:
 *   data-reveal            fade + rise when it enters the viewport (data-reveal-delay="0.1")
 *   data-split             headline split into words that slide up
 *   data-scrub             paragraph whose words light up as you scroll through it
 *   data-count="15.21"     number that counts up (keeps decimals and the comma of the text)
 *   data-count-group=" "   with data-count: thousands separator for whole numbers ("1 153")
 *   data-parallax="0.15"   element drifts vertically with scroll
 *
 * <html class="js-motion"> is set by an inline script so hidden states apply before paint;
 * the script removes it after 4 s if this component never runs.
 */

let lenis: Lenis | null = null;

export function scrollToHash(hash: string) {
  const el = document.querySelector(hash);
  if (!el) return;
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -72 });
  else el.scrollIntoView({ behavior: "smooth" });
}

function splitWords(el: HTMLElement) {
  if (el.dataset.splitDone) return Array.from(el.querySelectorAll<HTMLElement>(".split-word"));
  const words: HTMLElement[] = [];
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? "").split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const outer = document.createElement("span");
            outer.style.display = "inline-block";
            outer.style.overflow = "hidden";
            outer.style.verticalAlign = "top";
            outer.style.paddingBottom = "0.08em";
            outer.style.marginBottom = "-0.08em";
            const inner = document.createElement("span");
            inner.className = "split-word";
            inner.textContent = part;
            outer.appendChild(inner);
            frag.appendChild(outer);
            words.push(inner);
          }
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    });
  };
  walk(el);
  el.dataset.splitDone = "1";
  return words;
}

function scrubWords(el: HTMLElement) {
  if (el.dataset.scrubDone) return Array.from(el.querySelectorAll<HTMLElement>(".scrub-word"));
  const words: HTMLElement[] = [];
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        (child.textContent ?? "").split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
          else {
            const s = document.createElement("span");
            s.className = "scrub-word";
            s.textContent = part;
            frag.appendChild(s);
            words.push(s);
          }
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) walk(child);
    });
  };
  walk(el);
  el.dataset.scrubDone = "1";
  return words;
}

export function MotionProvider() {
  const pathname = usePathname();

  // Lenis lives for the whole session.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.add("motion-ready");
    if (reduced) {
      document.documentElement.classList.remove("js-motion");
      return;
    }
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // In-page anchors go through Lenis so the motion stays smooth.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const url = new URL(a.href, window.location.href);
      if (url.pathname === window.location.pathname && url.hash && href.includes("#")) {
        const target = document.querySelector(url.hash);
        if (target) {
          e.preventDefault();
          scrollToHash(url.hash);
          history.replaceState(null, "", url.hash);
        }
      }
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(raf);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // Reveal animations, rebuilt for each page.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.location.hash) {
      // let layout settle, then honour the hash
      window.setTimeout(() => scrollToHash(window.location.hash), 300);
    } else {
      lenis?.scrollTo(0, { immediate: true });
    }
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 32 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            delay: Number(el.dataset.revealDelay ?? 0),
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const words = splitWords(el);
        gsap.set(el, { autoAlpha: 1 });
        gsap.fromTo(
          words,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 1.1,
            ease: "power4.out",
            stagger: 0.05,
            delay: Number(el.dataset.revealDelay ?? 0),
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-scrub]").forEach((el) => {
        const words = scrubWords(el);
        gsap.set(el, { autoAlpha: 1 });
        gsap.fromTo(
          words,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const raw = el.dataset.count ?? "0";
        const target = parseFloat(raw.replace(",", "."));
        const decimals = (raw.split(/[.,]/)[1] ?? "").length;
        const comma = raw.includes(",");
        const group = el.dataset.countGroup;
        const obj = { v: 0 };
        el.textContent = "0";
        gsap.to(obj, {
          v: target,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            const s = obj.v.toFixed(decimals);
            if (group) el.textContent = s.replace(/\B(?=(\d{3})+(?!\d))/g, group);
            else el.textContent = comma ? s.replace(".", ",") : s;
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax ?? 0.15);
        gsap.to(el, {
          yPercent: -100 * speed,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => {
      window.clearTimeout(refresh);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
