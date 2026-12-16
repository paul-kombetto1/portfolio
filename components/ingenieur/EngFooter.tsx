import Link from "next/link";
import { ArrowUp } from "lucide-react";
import type { Lang } from "@/lib/types";
import type { EngDictionary } from "@/lib/eng-types";

interface EngFooterProps {
  lang: Lang;
  footer: EngDictionary["footer"];
  brand: string;
}

export function EngFooter({ lang, footer, brand }: EngFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-paper/70 backdrop-blur-sm">
      <div className="mx-auto flex max-w-content flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-ink-400">
          <span className="text-ink-800">{brand}</span>
          <span aria-hidden="true" className="text-ink-300">
            //
          </span>
          <span>{footer.note}</span>
          <span aria-hidden="true" className="text-ink-300">
            ·
          </span>
          <span>{year}</span>
        </div>

        <Link
          href={`/ingenieur/${lang}/#top`}
          className="group inline-flex items-center gap-2 border border-white/15 bg-white/[0.03] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-600 transition-colors hover:border-signal/60 hover:text-signal"
        >
          <span>{footer.backToTop}</span>
          <ArrowUp size={13} className="transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
        </Link>
      </div>
    </footer>
  );
}
