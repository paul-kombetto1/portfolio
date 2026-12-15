export function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div data-reveal className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
      <span className="text-signal">({index})</span>
      <span>{label}</span>
      <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
    </div>
  );
}
