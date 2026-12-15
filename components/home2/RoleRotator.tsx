"use client";

import { useEffect, useState } from "react";

/** Cycles through roles with a typing effect; static first role when motion is reduced. */
export function RoleRotator({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(roles[0] ?? "");
  const [phase, setPhase] = useState<"hold" | "erase" | "type">("hold");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || roles.length < 2) return;
    let t: number;
    const word = roles[i];
    if (phase === "hold") t = window.setTimeout(() => setPhase("erase"), 2200);
    else if (phase === "erase") {
      if (text.length) t = window.setTimeout(() => setText(text.slice(0, -1)), 28);
      else {
        setI((i + 1) % roles.length);
        setPhase("type");
      }
    } else {
      const next = roles[i];
      if (text.length < next.length) t = window.setTimeout(() => setText(next.slice(0, text.length + 1)), 55);
      else setPhase("hold");
    }
    void word;
    return () => window.clearTimeout(t);
  }, [phase, text, i, roles]);

  return (
    <span className="text-gradient font-semibold">
      {text}
      <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-signal align-middle" style={{ height: "1em" }} aria-hidden="true" />
    </span>
  );
}
