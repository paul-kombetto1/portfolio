import type { CreaDictionary } from "@/lib/creatif-types";

const fr: CreaDictionary = {
  meta: {
    title: "Paul KOMBETTO · Marketing digital, stratégie et création",
    description:
      "Portfolio marketing et création de Paul KOMBETTO : stratégie de contenu, positionnement, prospection B2B et création de visuels pour des marques et des communautés.",
  },
  nav: {
    brand: "PK / création",
    links: [
      { label: "Méthode", href: "#method" },
      { label: "Études de cas", href: "#work" },
      { label: "Créations", href: "#gallery" },
      { label: "Compétences", href: "#skills" },
      { label: "À propos", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
    langLabel: "Langue",
    menuLabel: "Menu",
    closeLabel: "Fermer",
  },
  hero: {
    eyebrow: "Marketing digital · Stratégie · Création",
    name: "Paul KOMBETTO",
    title: "Je rends les marques *claires*, *visibles* et *régulières*.",
    intro:
      "Stratège de contenu et créateur de visuels. Je pars de ce que la marque doit obtenir, je construis le message, puis je crée ce qui le porte : du plan de publication jusqu'à l'affiche.",
    ctaWork: "Voir les études de cas",
    ctaContact: "Me contacter",
    scrollHint: "Faites défiler",
    portraitAlt: "Portrait en noir et blanc de Paul KOMBETTO",
  },
  stats: {
    title: "Des résultats, pas seulement des visuels.",
    items: [
      { value: "+200 %", label: "de vues sur la page du Gavel Club", source: "Gavel Club" },
      { value: "150+", label: "inscriptions en une seule campagne", source: "Tout-Talent" },
      { value: "70+", label: "visuels et carrousels créés", source: "4 marques" },
      { value: "7", label: "vidéos réalisées", source: "Reels et spots" },
    ],
  },
  method: {
    eyebrow: "Méthode",
    title: "La stratégie d'abord. Le visuel ensuite.",
    intro:
      "Un beau visuel qui ne sert aucun objectif est vite oublié. Chaque création part d'une question simple : qu'est-ce que la marque doit obtenir ? Être connue, rassurer, recruter, vendre.",
    steps: [
      {
        num: "01",
        title: "Comprendre",
        text: "J'écoute la marque, ses clients et son marché. Je cherche le vrai problème avant de chercher une idée.",
      },
      {
        num: "02",
        title: "Positionner",
        text: "Je définis à qui l'on parle, ce qu'il doit retenir et pourquoi il devrait choisir cette marque plutôt qu'une autre.",
      },
      {
        num: "03",
        title: "Planifier",
        text: "Je choisis les canaux, les sujets et le rythme de publication. La régularité crée la confiance.",
      },
      {
        num: "04",
        title: "Créer",
        text: "Je produis les visuels, les carrousels et les vidéos courtes, avec une identité qu'on reconnaît au premier coup d'œil.",
      },
      {
        num: "05",
        title: "Convertir",
        text: "Je relie le contenu à l'action : inscriptions, prospects, rendez-vous. Le contenu attire, la relation conclut.",
      },
      {
        num: "06",
        title: "Mesurer",
        text: "Je regarde ce qui marche et ce qui ne marche pas. Je garde, j'ajuste, je recommence.",
      },
    ],
  },
  cases: {
    eyebrow: "Études de cas",
    title: "Quatre marques, quatre façons de se faire connaître.",
    intro:
      "Pour chacune : le défi de départ, la stratégie, les résultats et les visuels publiés.",
    labels: {
      context: "Le contexte",
      challenge: "Le défi",
      strategy: "La stratégie",
      results: "Les résultats",
      lesson: "Ce que j'en retiens",
      carousel: "Anatomie d'un carrousel",
      slide: "Slide",
    },
    items: [
      {
        slug: "gavel-club",
        org: "gavel",
        orgName: "Gavel Club Ganiatou Sambaou",
        year: "2025",
        role: "Vice-Président Relations publiques",
        title: "Faire vivre une communauté chaque semaine.",
        tagline: "Club d'art oratoire et de leadership affilié à Toastmasters, à Abomey-Calavi.",
        context:
          "Le Gavel Club Ganiatou Sambaou réunit des étudiants qui veulent apprendre à prendre la parole en public et à diriger. Le club vit de ses séances : sans public, il n'y a pas de club.",
        challenge:
          "Donner envie à des étudiants très occupés de venir chaque semaine, et garder le lien d'une séance à l'autre.",
        strategy: [
          "Un rendez-vous fixe : une affiche pour chaque séance, publiée quelques jours avant, avec le thème, l'animateur, la date et le lieu.",
          "Une boucle d'engagement : un remerciement après chaque séance, avec déjà la date du prochain rendez-vous.",
          "Une présence entre les séances : une citation de motivation le lundi, et des messages pour les grands moments (8 mars, Aïd el-Fitr, fête de l'Indépendance).",
          "Une identité unique, bleu et bordeaux, avec le même bandeau sur chaque publication, pour que le club soit reconnu au premier regard.",
        ],
        results: [
          { value: "+200 %", label: "de vues sur la page du club par rapport à avant" },
          { value: "28", label: "publications en sept mois, toutes avec la même identité" },
        ],
        lesson: "La régularité vaut plus qu'un coup d'éclat.",
        extra: "J'ai aussi animé l'une des formations du club : « L'art d'écouter, la clé invisible pour captiver et convaincre son auditoire ».",
        featuredIds: [
          "gavel-2025-03-15_1",
          "gavel-2025-07-24_1",
          "gavel-2025-07-12_1",
          "gavel-2025-04-08_1",
          "gavel-2025-03-08_1",
          "gavel-2025-09-11_1",
        ],
      },
      {
        slug: "tout-talent",
        org: "touttalent",
        orgName: "Tout-Talent",
        year: "2025",
        role: "AI & Tech Applied Growth Intern",
        title: "Rendre le recrutement IT simple à comprendre.",
        tagline: "Plateforme de recrutement dédiée aux profils IT et marketing digital, à Cotonou.",
        context:
          "Tout-Talent parle à deux publics à la fois : les entreprises qui recrutent des profils tech, et les talents qui cherchent un poste.",
        challenge:
          "Faire comprendre en un coup d'œil ce que la plateforme apporte aux recruteurs, tout en publiant chaque semaine les offres pour attirer les candidats.",
        strategy: [
          "Deux publics, deux messages : le temps gagné et les talents vérifiés pour les recruteurs, les offres de la semaine pour les candidats.",
          "Parler de la douleur avant le produit : les frustrations des recruteurs IT, les erreurs qui font fuir les bons développeurs.",
          "Un format fixe pour chaque offre d'emploi ou de stage, reconnaissable d'une offre à l'autre.",
          "Des carrousels qui racontent un problème en plusieurs étapes, puis amènent la solution.",
          "Les données des utilisateurs pour voir ce qui attire et ajuster les messages.",
        ],
        results: [
          { value: "150+", label: "inscriptions sur la plateforme en une seule campagne" },
          { value: "18", label: "publications en deux mois, dont deux vidéos" },
        ],
        lesson: "Quand on parle de la douleur du client, il écoute.",
        featuredIds: ["tt-2025-04-09_1", "tt-2025-03-19_2", "tt-2025-04-14_1", "tt-2025-05-05_1", "tt-2025-04-02_1", "tt-solution"],
        carousel: {
          slideIds: ["tt-carousel-1", "tt-carousel-2", "tt-carousel-3", "tt-carousel-4", "tt-carousel-5"],
          title: "« 3 frustrations des recruteurs IT »",
          intro: "Un carrousel construit comme une conversation : on nomme le problème, on le détaille, puis on apporte la réponse.",
          notes: [
            { title: "L'accroche", text: "Nommer la douleur du recruteur dès la première image, pour qu'il se reconnaisse." },
            { title: "Problème 1", text: "Trop de candidatures hors sujet : un fait concret, chiffré, que tout recruteur a vécu." },
            { title: "Problème 2", text: "Des semaines perdues pour un seul profil : on montre ce que le problème coûte." },
            { title: "Problème 3", text: "Les meilleurs talents ne répondent pas : la frustration monte d'un cran." },
            { title: "La solution", text: "Tout-Talent arrive seulement maintenant, avec des talents pré-validés et un appel à l'action clair." },
          ],
        },
      },
      {
        slug: "liam-partners",
        org: "liam",
        orgName: "LIAM Partners",
        year: "2025",
        role: "Création de contenu et identité de marque",
        title: "Présenter un cabinet d'affaires international.",
        tagline: "Cabinet qui met en relation entreprises, investisseurs et porteurs de projets entre l'Afrique et le reste du monde.",
        context:
          "LIAM Partners accompagne des entreprises, des investisseurs, des porteurs de projets et des distributeurs, avec une vision : faire de l'Afrique un carrefour d'affaires mondial.",
        challenge:
          "Faire comprendre sur LinkedIn qui est le cabinet, pour qui il travaille et pourquoi lui faire confiance.",
        strategy: [
          "Raconter la marque comme un fil, un visuel à la fois : la mission, la vision, la cible, les services, puis l'équipe.",
          "Construire la confiance : le réseau de partenaires, un témoignage client, la présence géographique.",
          "Passer à l'action : un appel à partenaires d'affaires et des offres d'accompagnement claires.",
          "Une charte constante, bleu et turquoise, avec le même bandeau de contact sur chaque visuel.",
        ],
        results: [
          { value: "16", label: "visuels pour une présentation de marque complète" },
          { value: "1", label: "identité visuelle cohérente, du premier au dernier visuel" },
        ],
        lesson: "Avant de vendre, une marque doit dire clairement qui elle est.",
        featuredIds: [
          "liam-notre-mission",
          "liam-notre-vision",
          "liam-nos-services",
          "liam-notre-equipe",
          "liam-positionnement-marque",
          "liam-presence-geographique",
        ],
      },
      {
        slug: "kawa-services",
        org: "kawa",
        orgName: "KAWA SERVICES",
        year: "2026",
        role: "Growth Management Intern",
        title: "Expliquer un logiciel B2B sans jargon.",
        tagline: "Solutions digitales sur mesure pour les entreprises, dont FluidPay, pour la gestion des collaborateurs et de la paie.",
        context:
          "KAWA SERVICES conçoit des solutions digitales sur mesure. FluidPay, sa solution de gestion des collaborateurs et de la paie, s'adresse aux PME.",
        challenge:
          "Un logiciel de paie n'est pas simple à rendre attirant. Il fallait partir des problèmes concrets des équipes plutôt que des fonctionnalités.",
        strategy: [
          "Partir du quotidien : la fin de mois, les erreurs, les relances, avant de parler du produit.",
          "Un carrousel en six étapes pour montrer FluidPay concrètement : préparer, valider, payer, suivre.",
          "Des contenus de marque pour la crédibilité : la technologie au service du métier, des solutions pensées pour chaque entreprise.",
          "Relier le contenu à la prospection : cibler les bons secteurs, trouver les décideurs, personnaliser le message, assurer le suivi.",
        ],
        results: [
          { value: "6", label: "slides pour expliquer un produit de bout en bout" },
          { value: "B2B", label: "un contenu relié à une démarche de prospection" },
        ],
        lesson: "Le contenu attire l'attention. La relation crée l'opportunité.",
        featuredIds: ["kawa-2026-09-17_1", "kawa-2026-09-07_1", "kawa-2026-09-10_1", "kawa-2026-09-15_fluidpay_1", "kawa-2026-09-22_1"],
        carousel: {
          slideIds: ["kawa-carousel-1", "kawa-carousel-2", "kawa-carousel-3", "kawa-carousel-4", "kawa-carousel-5", "kawa-carousel-6"],
          title: "« Comment FluidPay marche »",
          intro: "Un produit expliqué comme un parcours : chaque slide répond à une seule question.",
          notes: [
            { title: "La promesse", text: "Dire tout de suite ce qui change : le paiement mensuel, du début à la fin." },
            { title: "Préparer", text: "Tout part d'un seul endroit : chantier, mission, présence." },
            { title: "Valider", text: "Le contrôle interne sans relances : niveaux d'approbation, signataires." },
            { title: "Payer", text: "Le paiement part tout de suite, en Mobile Money. Pas demain, maintenant." },
            { title: "Suivre", text: "Chaque transaction reste visible : historique complet, traçabilité." },
            { title: "La conclusion", text: "Du premier besoin à la dernière trace, puis l'invitation à découvrir FluidPay." },
          ],
        },
      },
    ],
  },
  gallery: {
    eyebrow: "Créations",
    title: "Ce que j'ai créé.",
    intro: "Affiches, posts, carrousels et vidéos courtes, publiés pour des marques et des communautés. Filtrez, cliquez, agrandissez.",
    all: "Tout",
    categories: {
      events: "Événements",
      moments: "Moments",
      recruitment: "Recrutement",
      brand: "Messages de marque",
      identity: "Identité de marque",
      carousel: "Carrousels",
      video: "Vidéos",
    },
    orgs: {
      gavel: "Gavel Club",
      touttalent: "Tout-Talent",
      liam: "LIAM Partners",
      kawa: "KAWA SERVICES",
      autre: "Création personnelle",
    },
    more: "Voir plus de créations",
    close: "Fermer",
    prev: "Précédent",
    next: "Suivant",
    videoLabel: "Vidéo",
  },
  skills: {
    eyebrow: "Compétences",
    title: "Penser comme un stratège. Livrer comme un créatif.",
    intro: "Le marketing qui marche demande les deux : savoir où aller, et savoir fabriquer ce qui y mène.",
    groups: [
      {
        title: "Stratégie et business",
        items: [
          "Positionnement de marque",
          "Stratégie de contenu",
          "Plan éditorial",
          "Storytelling",
          "Prospection B2B",
          "CRM et suivi commercial",
          "Analyse de données",
          "A/B testing",
        ],
      },
      {
        title: "Création",
        items: [
          "Identité visuelle",
          "Affiches et posts",
          "Carrousels",
          "Vidéos courtes",
          "Offres d'emploi",
          "Rédaction",
        ],
      },
      {
        title: "Communication",
        items: ["Prise de parole en public", "Animation de séances", "Relations publiques", "Coordination d'équipe"],
      },
      {
        title: "Outils",
        items: ["Canva", "Outils d'IA", "Microsoft Office", "Google Workspace", "Trello", "Slack"],
      },
    ],
  },
  about: {
    eyebrow: "À propos",
    title: "Un ingénieur qui a choisi de faire comprendre.",
    paragraphs: [
      "Je ne suis pas arrivé au marketing par un parcours classique. Je suis diplômé en systèmes embarqués et IoT de l'IFRI-UAC.",
      "En travaillant avec des startups tech, j'ai compris qu'une bonne solution ne suffit pas : il faut qu'on la comprenne, qu'on la voie et qu'on ait envie de l'essayer.",
      "Depuis, je fais le lien entre un produit et son public. Je comprends la technique, et je parle le langage des clients. C'est ce qui me permet d'expliquer un logiciel, une plateforme ou un service à ceux qui doivent l'adopter.",
    ],
    signature: "Clarifier. Publier avec régularité. Relier le contenu à l'action.",
    education: [
      "Digital Marketing, FORCE-N Sénégal (UN-CHK), 2025",
      "Community Management, 2024",
      "Licence en systèmes embarqués et IoT, IFRI-UAC, 2025",
    ],
  },
  services: {
    eyebrow: "Ce que je fais",
    title: "Ce que je peux faire pour votre marque.",
    items: [
      { title: "Stratégie de contenu", text: "Clarifier le message, choisir les sujets, les canaux et le rythme de publication." },
      { title: "Création de visuels", text: "Posts, carrousels, affiches d'événements, offres d'emploi, vidéos courtes." },
      { title: "Animation de pages", text: "LinkedIn et Facebook, avec une identité que l'on reconnaît." },
      { title: "Du contenu à la prospection", text: "Relier ce qu'on publie aux opportunités commerciales, jusqu'au rendez-vous." },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Vous avez une marque à faire connaître ? Parlons-en.",
    text: "Je réponds à chaque message. Dites-moi en deux lignes ce que votre marque doit obtenir.",
    email: "paulkombetto1@gmail.com",
    phone: "+229 01 63 42 04 44",
    linkedinLabel: "LinkedIn",
    linkedinUrl: "https://www.linkedin.com/in/paul-kombetto",
    ctaEmail: "M'écrire",
    footer: "Paul KOMBETTO · Marketing digital, stratégie et création",
  },
};

export default fr;
