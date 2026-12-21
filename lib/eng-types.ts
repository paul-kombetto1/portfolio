/**
 * Types for the standalone engineering portfolio (/ingenieur/[lang]/).
 * This space is closed on itself: nothing here links to the personal site
 * or to the marketing portfolio.
 */

/** A photo/video slot. Without `src`, the UI draws a framed placeholder showing `label`. */
export interface EngMedia {
  src?: string;
  alt: string;
  /** Short caption under the frame, also shown inside an empty placeholder. */
  label: string;
  fit?: "cover" | "contain";
  credit?: string;
  illustration?: boolean;
}

export type ProjectFamily = "ai" | "iot" | "dev" | "auto";

export interface EngProject {
  slug: string;
  family: ProjectFamily;
  /** Shown in the "featured" band at the top. */
  featured?: boolean;
  title: string;
  tagline: string;
  /** Setting: thesis, club, hackathon, team… */
  setting?: string;
  year?: string;
  /** Short highlight shown as a stamp on the card: "3e prix", "17,5/20"… */
  badge?: string;
  role?: string;
  problem?: string;
  solution: string;
  highlights?: string[];
  contributions?: string[];
  stack?: string[];
  /** Block-diagram steps, left to right. */
  flow?: string[];
  outcome?: string;
  /** Main visual: photo of the prototype, screenshot, demo still. */
  cover: EngMedia;
  /** Extra photo slots for the project page. */
  gallery: EngMedia[];
  /** Optional demo-video slot. */
  video?: EngMedia;
}

export interface EngStat {
  value: string;
  label: string;
}

export interface EngHeroBadge {
  icon: "trophy" | "users" | "award" | "sparkles";
  value: string;
  label: string;
}

export interface EngExperience {
  role: string;
  org: string;
  place: string;
  period: string;
  story?: string;
  points: string[];
  metrics?: EngStat[];
  media?: EngMedia;
}

export interface EngAward {
  rank: string;
  title: string;
  org: string;
  year: string;
  note?: string;
  media: EngMedia;
}

export interface EngCert {
  title: string;
  issuer: string;
  year: string;
}

export interface EngProgram {
  code: string;
  kind?: "program" | "certification";
  title: string;
  org: string;
  period: string;
  format?: string;
  points: string[];
  highlight?: string;
  media?: EngMedia;
}

export interface EngDictionary {
  meta: { title: string; description: string };
  nav: {
    brand: string;
    links: { label: string; href: string }[];
    langLabel: string;
    menuLabel: string;
    closeLabel: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    title: string;
    summary: string;
    availability: string;
    ctaProjects: string;
    ctaContact: string;
    stats: EngStat[];
    portrait: EngMedia;
    badges?: EngHeroBadge[];
    orgsLabel?: string;
    orgs?: string[];
  };
  projects: {
    label: string;
    title: string;
    intro: string;
    countLabel?: string;
    groups: { family: ProjectFamily; title: string; intro: string }[];
    familyLabels: { ai: string; iot: string; dev: string; auto: string };
    openLabel: string;
    backLabel: string;
    nextLabel: string;
    sheet: {
      setting: string;
      year: string;
      role: string;
      problem: string;
      solution: string;
      highlights: string;
      contributions: string;
      stack: string;
      flow: string;
      outcome: string;
      gallery: string;
      video: string;
      placeholder: string;
      illustrationNote: string;
      illustrationText: string;
    };
    items: EngProject[];
  };
  skills: { label: string; title: string; groups: { title: string; items: string[] }[] };
  experience: { label: string; title: string; intro?: string; items: EngExperience[] };
  education: {
    label: string;
    title: string;
    degree: { title: string; school: string; period: string; details: string[]; coursesTitle: string; courses: string[]; media: EngMedia };
    certsTitle: string;
    certs: EngCert[];
    programsTitle: string;
    programs: EngProgram[];
  };
  awards: { label: string; title: string; items: EngAward[]; eventsTitle: string; events: string[] };
  contact: {
    label: string;
    title: string;
    text: string;
    email: string;
    emailLabel: string;
    copyLabel?: string;
    copiedLabel?: string;
    linkedinLabel: string;
    linkedinUrl: string;
    locationLabel: string;
    location: string;
    languagesLabel: string;
    languages: string;
  };
  footer: { note: string; backToTop: string };
}
