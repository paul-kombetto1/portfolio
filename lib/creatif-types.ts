// Types du portfolio « Marketing & Création » (espace /creatif/[lang]/).
// Les textes vivent dans content/creatif/fr.ts et en.ts ; les médias dans content/creatif/media.ts.

export type CreaLang = "fr" | "en";

/** Organisations, dans l'ordre chronologique d'arrivée (pas de dates affichées, seulement les années). */
export type CreaOrgId = "gavel" | "touttalent" | "liam" | "kawa" | "autre";

/** Filtres de la galerie. */
export type CreaCategory =
  | "events"
  | "moments"
  | "recruitment"
  | "brand"
  | "identity"
  | "carousel"
  | "video";

export type CreaStat = { value: string; label: string; source: string };

export type CreaStep = { num: string; title: string; text: string };

export type CreaSlideNote = { title: string; text: string };

export type CreaCarousel = {
  /** Identifiants des slides dans content/creatif/media.ts, dans l'ordre. */
  slideIds: string[];
  title: string;
  intro: string;
  /** Une annotation par slide, même ordre que slideIds. */
  notes: CreaSlideNote[];
};

export type CreaCase = {
  slug: string;
  org: CreaOrgId;
  orgName: string;
  year: string;
  role: string;
  title: string;
  tagline: string;
  context: string;
  challenge: string;
  /** La stratégie, en étapes courtes. */
  strategy: string[];
  /** Les résultats mis en avant (chiffre + libellé). */
  results: { value: string; label: string }[];
  lesson: string;
  /** Visuels phares de l'étude (identifiants média). */
  featuredIds: string[];
  carousel?: CreaCarousel;
  extra?: string;
};

export type CreaSkillGroup = { title: string; items: string[] };

export type CreaService = { title: string; text: string };

export type CreaDictionary = {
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
    /** Les mots entre *astérisques* sont mis en valeur (bleu / italique). */
    title: string;
    intro: string;
    ctaWork: string;
    ctaContact: string;
    scrollHint: string;
    portraitAlt: string;
  };
  stats: { title: string; items: CreaStat[] };
  method: { eyebrow: string; title: string; intro: string; steps: CreaStep[] };
  cases: { eyebrow: string; title: string; intro: string; labels: CaseLabels; items: CreaCase[] };
  gallery: {
    eyebrow: string;
    title: string;
    intro: string;
    all: string;
    categories: Record<CreaCategory, string>;
    orgs: Record<CreaOrgId, string>;
    more: string;
    close: string;
    prev: string;
    next: string;
    videoLabel: string;
  };
  skills: { eyebrow: string; title: string; intro: string; groups: CreaSkillGroup[] };
  about: { eyebrow: string; title: string; paragraphs: string[]; signature: string; education: string[] };
  services: { eyebrow: string; title: string; items: CreaService[] };
  contact: {
    eyebrow: string;
    title: string;
    text: string;
    email: string;
    phone: string;
    linkedinLabel: string;
    linkedinUrl: string;
    ctaEmail: string;
    footer: string;
  };
};

export type CaseLabels = {
  context: string;
  challenge: string;
  strategy: string;
  results: string;
  lesson: string;
  carousel: string;
  slide: string;
};
