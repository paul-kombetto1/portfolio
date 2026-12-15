export function Marquee({ words }: { words: string[] }) {
  const row = [...words, ...words, ...words];
  return (
    <div aria-hidden="true" className="relative overflow-hidden border-y border-white/[0.07] py-6 sm:py-8">
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
        {[0, 1].map((k) => (
          <div key={k} className="flex items-center gap-10">
            {row.map((w, i) => (
              <span key={`${k}-${i}`} className="flex items-center gap-10">
                <span
                  className={`font-display text-5xl font-extrabold tracking-[-0.04em] sm:text-7xl ${
                    i % 2 ? "text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.35)]" : "text-ink-900"
                  }`}
                >
                  {w}
                </span>
                <span className="text-3xl text-signal sm:text-5xl">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
