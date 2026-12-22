"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type CreaLoaderProps = {
  brand: string;
  onComplete: () => void;
};

export function CreaLoader({ brand, onComplete }: CreaLoaderProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVisible(false);
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 640; // < 1s snappy studio loader
    let rafId = 0;
    let finishTimer = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const raw = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - raw, 3);
      setProgress(Math.round(eased * 100));

      if (raw < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        finishTimer = window.setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 120);
      }
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="crea-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[110] flex flex-col items-center justify-center bg-white px-6"
          aria-hidden="true"
        >
          <div className="w-full max-w-xs space-y-4">
            <div className="crea-mono flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#0F172A]">
              <span>{brand}</span>
              <span className="text-[#2563EB]">{String(progress).padStart(3, "0")}%</span>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#DBEAFE]">
              <div
                className="h-full bg-[#2563EB] transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
