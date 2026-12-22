// Types du portfolio « Marketing & Création » (espace /creatif/[lang]/).
// Les textes vivent dans content/creatif/fr.ts et en.ts ; les médias dans content/creatif/media.ts.
//
// Ordre de la page d'accueil :
//   hero → expertise (+ stats) → method → cases (résumés) → creation → about → contact
// Chaque étude de cas a sa page complète : /creatif/[lang]/cas/[slug]/

export type CreaLang = "fr" | "en";

/** Organisations, dans l'ordre chronologique d'arrivée (pas de dates affichées, seulement les années). */
export type CreaOrgId = "gavel" | "touttalent" | "liam" | "kawa" | "autre";

/** Catégories techniques des médias (media.ts). Elles ne sont plus affichées comme filtres. */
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

export type CreaPillar = { num: string; title: string; text: string; items: string[] };

export type CreaCase = {
  slug: string;
  org: CreaOrgId;
  orgName: string;
  year: string;
  role: string;
  title: string;
  tagline: string;
  /** Résumé de deux phrases maximum, affiché sur l'accueil. */
  summary: string;
  /** Le résultat mis en avant sur la carte de l'accueil (index dans results). */
  headlineResult: number;
  /** Deux visuels miniatures pour la carte de l'accueil. */
  coverIds: [string, string];
  context: string;
  challenge: string;
  /** La stratégie, en étapes courtes. */
  strategy: string[];
  /** Les résultats (chiffre + libellé). */
  results: { value: string; label: string }[];
  lesson: string;
  extra?: string;
};

/** Une ligne de l'ébauche de calendrier éditorial (données fictives). */
export type CreaCalendarRow = { day: string; channel: string; format: string; topic: string; goal: string };

export type CreaField = { label: string; value: string };

export type CreaKpi = { label: string; value: string; trend: string };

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
  /** Ce que je fais : remplace les anciennes sections « Compétences » et « Services ». */
  expertise: {
    eyebrow: string;
    title: string;
    intro: string;
    pillars: CreaPillar[];
    toolsLabel: string;
    tools: string[];
  };
  stats: { title: string; items: CreaStat[] };
  method: { eyebrow: string; title: string; intro: string; steps: CreaStep[] };
  cases: {
    eyebrow: string;
    title: string;
    intro: string;
    labels: {
      context: string;
      challenge: string;
      strategy: string;
      results: string;
      lesson: string;
      readMore: string;
      back: string;
      visuals: string;
      videos: string;
      next: string;
      role: string;
    };
    items: CreaCase[];
  };
  creation: {
    eyebrow: string;
    title: string;
    intro: string;
    /** Groupe 1 : ce qui a été publié. */
    publishedLabel: string;
    /** Groupe 2 : le travail de l'ombre, montré en ébauches. */
    behindLabel: string;
    behindIntro: string;
    /** Mention affichée sur chaque ébauche. */
    sampleBadge: string;
    visuals: { title: string; text: string; all: string; more: string; less: string };
    videos: { title: string; text: string };
    carousels: { title: string; text: string; steps: CreaStep[] };
    calendar: { title: string; text: string; brand: string; headers: string[]; rows: CreaCalendarRow[] };
    persona: { title: string; text: string; name: string; fields: CreaField[] };
    brief: { title: string; text: string; campaign: string; fields: CreaField[] };
    dashboard: {
      title: string;
      text: string;
      period: string;
      kpis: CreaKpi[];
      keepLabel: string;
      keep: string;
      adjustLabel: string;
      adjust: string;
    };
    orgs: Record<CreaOrgId, string>;
    close: string;
    prev: string;
    next: string;
    videoLabel: string;
  };
  about: { eyebrow: string; title: string; paragraphs: string[]; signature: string; education: string[] };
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
