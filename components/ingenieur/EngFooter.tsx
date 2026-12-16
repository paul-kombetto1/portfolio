import Link from "next/link";
import { ArrowUp } from "lucide-react";
import type { Lang } from "@/lib/types";
import type { EngDictionary } from "@/lib/eng-types";

interface EngFooterProps {
  lang: Lang;
  footer: EngDictionary["footer"];
  brand: string;
}

function splitBrand(brand: string): { main: string; sub: string | null } {
  const slashIdx = brand.indexOf("/");
  if (slashIdx === -1) return { main: brand, sub: null };
  return { main: brand.slice(0, slashIdx), sub: brand.slice(slashIdx) };
}

export function EngFooter({ lang, footer, brand }: EngFooterProps) {
  const year = new Date().getFullYear();
  const brandParts = splitBrand(brand);

  return (
    <footer className="relative z-10 border-t border-[#DDE5F0] bg-[#F4F7FC]">
      <div className="mx-auto flex max-w-content flex-col items-start justify-between gap-4 px-5 py-10 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#64748B]">
          <span className="inline-flex items-center gap-2 font-eng text-[15px] font-semibold tracking-[-0.02em] text-[#0A1633]">
            <span className="h-2 w-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
            <span>
              {brandParts.main}
              {brandParts.sub ? (
                <span className="font-normal text-[#64748B]">{brandParts.sub}</span>
              ) : null}
            </span>
          </span>
          <span aria-hidden="true">·</span>
          <span>{footer.note}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-xs">{year}</span>
        </div>

        <Link
          href={`/ingenieur/${lang}/#top`}
          className="group inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium text-[#475569] transition-colors hover:text-[#0A1633] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          <span>{footer.backToTop}</span>
          <ArrowUp
            size={15}
            className="transition-transform group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </footer>
  );
}
