"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  resetCreaCursor,
  setCreaCursor,
  subscribeCreaCursor,
  type CreaCursorState,
} from "./crea-scroll-store";

export function CreaCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [state, setState] = useState<CreaCursorState>({
    mode: "default",
    label: "",
    inverse: false,
  });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    const unsub = subscribeCreaCursor(setState);

    return () => {
      unsub();
    };
  }, []);

  useEffect(() => {
    if (!enabled || !cursorRef.current) return;

    const el = cursorRef.current;
    const xTo = gsap.quickTo(el, "x", { duration: 0.22, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.22, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-orbit-canvas]")) return;
      const inInverse = Boolean(target?.closest("[data-cursor-theme='inverse']"));
      const labelled = target?.closest<HTMLElement>("[data-cursor-label]");
      const interactive = target?.closest("a, button");

      if (labelled?.dataset.cursorLabel) {
        setCreaCursor({
          mode: "pill",
          label: labelled.dataset.cursorLabel,
          inverse: inInverse,
        });
      } else if (interactive) {
        setCreaCursor({ mode: "link", label: "", inverse: inInverse });
      } else {
        setCreaCursor({ mode: "default", label: "", inverse: inInverse });
      }
    };

    const onLeave = () => {
      setVisible(false);
      resetCreaCursor();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isPill = state.mode === "pill" && state.label.length > 0;
  const isLink = state.mode === "link";

  const sizeClass = isPill
    ? "h-10 px-4 shadow-lg shadow-[#2563EB]/25"
    : isLink
      ? "h-7 w-7 opacity-85"
      : "h-3.5 w-3.5 opacity-95";

  const colorStyle = state.inverse
    ? {
        backgroundColor: "#FFFFFF",
        color: "#2563EB",
        border: "1px solid rgba(255,255,255,0.6)",
      }
    : {
        backgroundColor: isLink ? "rgba(37, 99, 235, 0.16)" : "#2563EB",
        color: "#FFFFFF",
        border: isLink ? "1.5px solid #2563EB" : "1px solid rgba(37,99,235,0.3)",
      };

  return (
    <div
      ref={cursorRef}
      className="crea-cursor"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      <div className={`crea-cursor-dot ${sizeClass}`} style={colorStyle}>
        {isPill ? <span>{state.label}</span> : null}
      </div>
    </div>
  );
}
