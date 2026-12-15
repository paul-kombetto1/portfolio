import Link from "next/link";
import { ArrowUp } from "lucide-react";
import type { Lang, Navigation, ProfileContent } from "@/lib/types";
import { withLang } from "@/lib/navigation";
import { Container } from "@/components/ui/Container";

export function Footer({
  lang,
  nav,
  profile,
  tagline,
  rights,
}: {
  lang: Lang;
  nav: Navigation;
  profile: ProfileContent;
  tagline: string;
  rights: string;
}) {
  const [first, ...rest] = profile.name.split(" ");
  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/[0.07] pt-16">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal">{tagline}</p>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-400">
              {nav.exploreLinks.map((l) => (
                <li key={l.href}>
                  <Link href={withLang(lang, l.href)} className="transition-colors hover:text-ink-900">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink-900">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="transition-colors hover:text-ink-900">
                  Email
                </a>
              </li>
            </ul>
          </div>
          <Link
            href={withLang(lang, "/#top")}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.14em] text-ink-500 transition-colors hover:border-white/40 hover:text-ink-900"
          >
            {lang === "fr" ? "Haut de page" : "Back to top"}
            <ArrowUp size={14} />
          </Link>
        </div>
      </Container>

      <p
        aria-hidden="true"
        className="text-gradient pointer-events-none mt-12 select-none whitespace-nowrap text-center font-display text-[18vw] font-extrabold leading-[0.78] tracking-[-0.05em] opacity-80 [mask-image:linear-gradient(180deg,#000_30%,transparent_95%)]"
      >
        {rest.join(" ") || first}
      </p>

      <Container className="flex flex-col gap-2 border-t border-white/[0.07] py-6 text-xs text-ink-400 sm:flex-row sm:justify-between">
        <span>
          © {new Date().getFullYear().toString()} {profile.name}. {rights}
        </span>
        <span>{profile.location}</span>
      </Container>
    </footer>
  );
}
