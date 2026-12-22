"use client";

import type Lenis from "lenis";

export type CreaCursorMode = "default" | "link" | "pill";

export type CreaCursorState = {
  mode: CreaCursorMode;
  label: string;
  inverse: boolean;
};

type CursorListener = (state: CreaCursorState) => void;

const listeners = new Set<CursorListener>();

let cursorState: CreaCursorState = {
  mode: "default",
  label: "",
  inverse: false,
};

let lenisInstance: Lenis | null = null;

/** Mutable shared scroll physics ref read inside requestAnimationFrame loops (Three.js & Marquee). */
export const creaScrollPhysics = {
  velocity: 0,
  scrollY: 0,
};

export function setCreaLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export function getCreaLenis(): Lenis | null {
  return lenisInstance;
}

export function scrollCreaToHash(hash: string) {
  if (typeof window === "undefined" || !hash) return;
  if (hash === "#top") {
    if (lenisInstance) {
      lenisInstance.scrollTo(0, { duration: 1.0 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    return;
  }
  const el = document.querySelector(hash);
  if (!el) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(el as HTMLElement, { offset: -72 });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export function pauseCreaScroll(paused: boolean) {
  if (!lenisInstance) return;
  if (paused) {
    lenisInstance.stop();
  } else {
    lenisInstance.start();
  }
}

function emitCursor() {
  listeners.forEach((fn) => fn(cursorState));
}

export function setCreaCursor(next: Partial<CreaCursorState>) {
  cursorState = { ...cursorState, ...next };
  emitCursor();
}

export function resetCreaCursor() {
  cursorState = { ...cursorState, mode: "default", label: "" };
  emitCursor();
}

export function subscribeCreaCursor(listener: CursorListener): () => void {
  listeners.add(listener);
  listener(cursorState);
  return () => {
    listeners.delete(listener);
  };
}
