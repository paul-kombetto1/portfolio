import type { PersoDictionary } from "@/lib/personnel-types";

export function PersoContact({ contact }: { contact: PersoDictionary["contact"] }) {
  const [user, domain] = contact.email.split("@");
  const tel = contact.phone.replace(/[^+\d]/g, "");
  return (
    <section id="contact" className="pp-section !pb-10">
      <div className="pp-wrap">
        <div className="pp-contact-panel" data-reveal>
          <div className="relative max-w-3xl">
            <p className="pp-eyebrow !text-white before:!bg-white">{contact.eyebrow}</p>
            <h2 className="pp-h2 mt-4 !text-white">{contact.title}</h2>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-white/85">{contact.text}</p>
            <a href={`mailto:${contact.email}`} className="pp-email mt-10 inline-block text-white">
              {user}@<wbr />
              {domain}
            </a>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${contact.email}`} className="pp-btn pp-btn-white">
                {contact.ctaEmail}
              </a>
              <a href={`tel:${tel}`} className="pp-btn pp-btn-outline-white">
                {contact.phone}
              </a>
              <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className="pp-btn pp-btn-outline-white">
                {contact.linkedinLabel}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-white/20 pt-6">
              <span className="text-[0.9rem] font-semibold text-white/80">{contact.interestsLabel}</span>
              <ul className="flex flex-wrap gap-2">
                {contact.interests.map((it) => (
                  <li key={it} className="rounded-full bg-white px-3 py-1 text-[0.82rem] font-semibold text-[#16307A]">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <footer className="mt-8 flex flex-col items-center justify-between gap-3 text-[0.85rem] sm:flex-row">
          <span>{contact.footer}</span>
          <span className="pp-mono text-[0.75rem]">© {new Date().getFullYear()}</span>
        </footer>
      </div>
    </section>
  );
}
