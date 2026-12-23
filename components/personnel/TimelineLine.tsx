"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Vertical line that fills as the timeline scrolls through the viewport. */
export function TimelineLine({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current || !fill.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fill.current.style.transform = "scaleY(1)";
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.fromTo(
      fill.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: 0.5 },
      }
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div ref={root} className={`pp-timeline ${className}`}>
      <div className="pp-tl-track" aria-hidden="true" />
      <div ref={fill} className="pp-tl-fill" aria-hidden="true" />
      {children}
    </div>
  );
}
