"use client";

import dynamic from "next/dynamic";

// WebGL only runs in the browser; the static HTML just keeps the dark canvas colour.
const ParticleField = dynamic(() => import("@/components/three/ParticleField").then((m) => m.ParticleField), {
  ssr: false,
});

/** `light`: blue particles on white, without the dark vignette and glows. */
export function Background({ light = false }: { light?: boolean }) {
  if (light) return <ParticleField light colorA="#60A5FA" colorB="#1D4ED8" />;
  return (
    <>
      <ParticleField />
      {/* readability veil + soft glows */}
      <div aria-hidden="true" className="vignette pointer-events-none fixed inset-0 z-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-40 top-[-20vh] z-0 h-[60vh] w-[60vh] rounded-full bg-blue-500/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -right-40 bottom-[-20vh] z-0 h-[60vh] w-[60vh] rounded-full bg-signal/10 blur-[120px]"
      />
    </>
  );
}
