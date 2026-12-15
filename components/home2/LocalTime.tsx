"use client";

import { useEffect, useState } from "react";

/** Live clock for Cotonou (UTC+1, no DST). */
export function LocalTime({ city }: { city: string }) {
  const [time, setTime] = useState<string>("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Porto-Novo" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="inline-flex items-center gap-2">
      <span className="h-1.5 w-1.5 rounded-full bg-signal" />
      <span suppressHydrationWarning>{time || "--:--"}</span>
      <span className="text-ink-300">·</span>
      {city}
    </span>
  );
}
