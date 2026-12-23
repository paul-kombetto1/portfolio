// Types du site personnel (accueil, /[lang]/) : la personne derrière les deux portfolios.
// Textes : content/personnel/fr.ts et en.ts. Photos : public/media/personnel/.
//
// Ordre de la page :
//   hero → story (qui je suis) → sides (côté technique + côté créatif, liens vers les 2 portfolios)
//   → leadership (engagements) → events (conférences et voyages) → awards → beliefs (ce qui me guide)
//   → vision → contact

export type PersoLang = "fr" | "en";

export type PersoPhoto = { src: string; alt: string; caption?: string };

export type PersoStat = { value: string; label: string };

export type PersoSide = {
  key: "tech" | "creative";
  eyebrow: string;
  title: string;
  text: string;
  points: string[];
  stats: PersoStat[];
  cta: string;
  /** Chemin interne, sans basePath : /ingenieur/fr/ ou /creatif/fr/. */
  href: string;
  photo?: PersoPhoto;
};

export type PersoRole = {
  org: string;
  role: string;
  years: string;
  story: string;
  highlight?: PersoStat;
  photo?: PersoPhoto;
};

export type PersoEvent = {
  name: string;
  place: string;
  year: string;
  kind: "conference" | "travel" | "hackathon" | "tech";
  note?: string;
};

export type PersoAward = { title: string; org: string; year: string; note?: string; photo?: PersoPhoto };

export type PersoBelief = { title: string; text: string };

export type PersoDictionary = {
  meta: { title: string; description: string };
  /** Animation d'ouverture : les deux côtés, puis le nom. */
  splash: { sides: [string, string]; skip: string };
  nav: { brand: string; links: { label: string; href: string }[]; langLabel: string; menuLabel: string; closeLabel: string };
  hero: {
    eyebrow: string;
    name: string;
    /** Les mots entre *astérisques* sont mis en valeur. */
    title: string;
    intro: string;
    ctaStory: string;
    ctaContact: string;
    /** Chiffres d'accroche : les mêmes que l'en-tête du portfolio ingénieur. */
    stats: PersoStat[];
    portrait: PersoPhoto;
    tags: string[];
  };
  story: { eyebrow: string; title: string; paragraphs: string[]; quote: string; photo: PersoPhoto };
  sides: { eyebrow: string; title: string; intro: string; items: PersoSide[] };
  leadership: { eyebrow: string; title: string; intro: string; items: PersoRole[]; mentorsTitle: string; mentors: string[] };
  events: { eyebrow: string; title: string; intro: string; kinds: Record<PersoEvent["kind"], string>; items: PersoEvent[] };
  awards: { eyebrow: string; title: string; intro: string; items: PersoAward[] };
  beliefs: { eyebrow: string; title: string; items: PersoBelief[] };
  vision: { eyebrow: string; title: string; text: string };
  contact: {
    eyebrow: string;
    title: string;
    text: string;
    email: string;
    phone: string;
    linkedinLabel: string;
    linkedinUrl: string;
    ctaEmail: string;
    interestsLabel: string;
    interests: string[];
    footer: string;
  };
};
