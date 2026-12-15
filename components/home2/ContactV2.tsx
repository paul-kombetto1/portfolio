"use client";

import { useState } from "react";
import { Download, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import type { ContactFormContent, ProfileContent } from "@/lib/types";
import { asset } from "@/lib/asset";
import { SectionLabel } from "@/components/home2/SectionLabel";

export function ContactV2({
  form,
  profile,
  labels,
}: {
  form: ContactFormContent;
  profile: ProfileContent;
  labels: { email: string; phone: string; location: string; linkedin: string; resume: string };
}) {
  const [data, setData] = useState({ name: "", email: "", subject: "", message: "" });

  // No server: compose the email in the visitor's mail app.
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `${data.message}\n\n— ${data.name}${data.email ? ` (${data.email})` : ""}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(data.subject || form.label)}&body=${encodeURIComponent(body)}`;
  };

  const field =
    "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-ink-900 placeholder:text-ink-400 transition-colors focus:border-signal/60 focus:bg-white/[0.05]";

  const rows = [
    { icon: <Mail size={16} />, label: labels.email, value: profile.email, href: `mailto:${profile.email}` },
    { icon: <Phone size={16} />, label: labels.phone, value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: <MapPin size={16} />, label: labels.location, value: profile.location },
    { icon: <Linkedin size={16} />, label: labels.linkedin, value: profile.linkedin, href: profile.linkedinUrl },
  ];

  return (
    <section id="contact" data-scene="4" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-12">
        <SectionLabel index="06" label={form.label} />
        <h2 className="mt-10 font-display text-[13vw] font-extrabold leading-[0.92] tracking-[-0.045em] text-ink-900 sm:text-7xl lg:text-[6.5rem]">
          <span data-split className="block">
            {form.titleTop}
          </span>
          <span data-split data-reveal-delay="0.1" className="block text-gradient">
            {form.titleAccent}
          </span>
        </h2>

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.9fr,1.1fr] lg:gap-12">
          <div data-reveal className="flex flex-col">
            <p className="max-w-md text-[15px] leading-relaxed text-ink-500">{form.available}</p>
            <ul className="mt-8 divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {rows.map((r) => (
                <li key={r.label} className="flex items-center gap-4 py-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-signal">
                    {r.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-400">{r.label}</span>
                    {r.href ? (
                      <a
                        href={r.href}
                        target={r.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="block truncate text-[15px] text-ink-900 transition-colors hover:text-signal"
                      >
                        {r.value}
                      </a>
                    ) : (
                      <span className="block text-[15px] text-ink-900">{r.value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <a
              href={asset("/media/documents/cv.pdf")}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-ink-900 transition-colors hover:border-white/50"
            >
              {labels.resume}
              <Download size={16} />
            </a>
          </div>

          <form data-reveal data-reveal-delay="0.1" onSubmit={onSubmit} className="glass rounded-3xl p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="sr-only">{form.name}</span>
                <input
                  required
                  className={field}
                  placeholder={form.name}
                  value={data.name}
                  onChange={(e) => setData({ ...data, name: e.target.value })}
                  autoComplete="name"
                />
              </label>
              <label className="block">
                <span className="sr-only">{form.email}</span>
                <input
                  type="email"
                  className={field}
                  placeholder={form.email}
                  value={data.email}
                  onChange={(e) => setData({ ...data, email: e.target.value })}
                  autoComplete="email"
                />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="sr-only">{form.subject}</span>
              <input
                className={field}
                placeholder={form.subject}
                value={data.subject}
                onChange={(e) => setData({ ...data, subject: e.target.value })}
              />
            </label>
            <label className="mt-4 block">
              <span className="sr-only">{form.message}</span>
              <textarea
                required
                rows={6}
                className={`${field} resize-none`}
                placeholder={form.message}
                value={data.message}
                onChange={(e) => setData({ ...data, message: e.target.value })}
              />
            </label>
            <button
              type="submit"
              className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink-900 px-6 py-4 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5"
            >
              {form.send}
              <Send size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <p className="mt-3 text-center text-xs text-ink-400">{form.note}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
