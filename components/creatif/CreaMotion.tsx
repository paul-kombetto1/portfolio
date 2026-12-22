"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { creaScrollPhysics, scrollCreaToHash, setCreaLenis } from "./crea-scroll-store";

export function CreaMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    document.documentElement.classList.add("motion-ready");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      document.documentElement.classList.remove("js-motion");
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.35,
    });
    setCreaLenis(lenis);

    lenis.on("scroll", () => {
      creaScrollPhysics.velocity = lenis.velocity;
      creaScrollPhysics.scrollY = lenis.scroll;
      ScrollTrigger.update();
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
      // Smoothly decay velocity when scroll stops
      creaScrollPhysics.velocity *= 0.92;
      if (Math.abs(creaScrollPhysics.velocity) < 0.01) {
        creaScrollPhysics.velocity = 0;
      }
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const onAnchorClick = (event: MouseEvent) => {
      const targetEl = event.target as HTMLElement | null;
      const anchor = targetEl?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") ?? "";
      if (!href.startsWith("#")) return;
      event.preventDefault();
      scrollCreaToHash(href);
      if (href !== "#top") {
        window.history.replaceState(null, "", href);
      } else {
        window.history.replaceState(null, "", window.location.pathname);
      }
    };

    document.addEventListener("click", onAnchorClick);

    if (window.location.hash) {
      window.setTimeout(() => scrollCreaToHash(window.location.hash), 360);
    }

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 650);

    return () => {
      window.clearTimeout(refreshTimer);
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      setCreaLenis(null);
      creaScrollPhysics.velocity = 0;
    };
  }, []);

  return null;
}
