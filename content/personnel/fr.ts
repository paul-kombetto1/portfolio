import type { PersoDictionary } from "@/lib/personnel-types";

const fr: PersoDictionary = {
  meta: {
    title: "Paul KOMBETTO · Ingénieur, communicant, leader engagé",
    description:
      "Le site personnel de Paul KOMBETTO : son histoire, son côté technique, son côté créatif, ses engagements associatifs, ses conférences, ses distinctions et sa vision pour l'agritech au Bénin.",
  },
  nav: {
    brand: "Paul KOMBETTO",
    links: [
      { label: "Mon histoire", href: "#story" },
      { label: "Ce que je fais", href: "#sides" },
      { label: "Engagements", href: "#leadership" },
      { label: "Conférences", href: "#events" },
      { label: "Distinctions", href: "#awards" },
      { label: "Contact", href: "#contact" },
    ],
    langLabel: "Langue",
    menuLabel: "Menu",
    closeLabel: "Fermer",
  },
  hero: {
    eyebrow: "Ingénieur · Communicant · Leader associatif",
    name: "Paul KOMBETTO",
    title: "Je relie la *technologie* aux gens qui en ont *besoin*.",
    intro:
      "Ingénieur en systèmes embarqués et IoT, je construis des solutions, je les fais comprendre, et je m'engage pour que les jeunes de mon pays aient leur place dans ce qui se construit.",
    ctaStory: "Découvrir mon histoire",
    ctaContact: "Me contacter",
    stats: [
      { value: "3+", label: "ans d'expérience en IA" },
      { value: "18+", label: "projets en IA, IoT, automatisation et développement" },
      { value: "Top 10", label: "École d'Été sur l'IA (EEIA) 2024" },
      { value: "3e prix", label: "Benin Multimodal AI Hackathon 2024" },
    ],
    portrait: { src: "/media/personnel/portrait-nb.webp", alt: "Portrait en noir et blanc de Paul KOMBETTO" },
    tags: ["Bénin", "IoT et IA", "Marketing", "Leadership", "Agritech"],
  },
  story: {
    eyebrow: "Mon histoire",
    title: "Tout est parti d'une question : comment aider mes parents ?",
    paragraphs: [
      "J'ai grandi dans le nord du Bénin, dans une famille d'agriculteurs. Chaque année, mes parents donnaient tout à leurs champs, et chaque année la récolte était plus petite que leurs efforts. La pluie qui manque, les maladies des plantes, des problèmes découverts trop tard.",
      "J'ai pu faire des études grâce au soutien d'une fondation humanitaire. J'ai choisi les systèmes embarqués et l'IoT à l'IFRI, à l'Université d'Abomey-Calavi. Pour mon mémoire, j'ai conçu seul une serre connectée pour les petits producteurs.",
      "En chemin, j'ai compris qu'une bonne solution ne suffit pas : il faut qu'on la comprenne et qu'on ait envie de l'adopter. C'est pour ça que je travaille aussi la communication et le marketing, et que je m'engage dans des associations où l'on apprend à rassembler.",
      "Aujourd'hui, je partage mon temps entre la technologie, la communication et la transmission. Et je garde le même cap : bâtir un jour au Bénin un lieu où agriculteurs, ingénieurs et investisseurs travaillent ensemble.",
    ],
    quote: "Une technologie n'a d'impact que si ceux qui en ont besoin peuvent l'utiliser.",
    photo: { src: "/media/personnel/portrait-couleur.webp", alt: "Paul KOMBETTO en chemise, portrait en couleur" },
  },
  sides: {
    eyebrow: "Ce que je fais",
    title: "Deux métiers, un même fil.",
    intro:
      "D'un côté, je construis la technologie. De l'autre, je la rends claire et désirable. Chaque côté a son propre portfolio, avec les projets en détail.",
    items: [
      {
        key: "tech",
        eyebrow: "Côté technique",
        title: "L'ingénieur IA et IoT",
        text: "Je conçois des systèmes connectés et des applications d'IA utiles sur le terrain, et je forme les autres à ces technologies.",
        points: [
          "Une serre connectée pour les petits producteurs, conçue seul de A à Z",
          "Une application qui détecte les maladies des plantes par vision par ordinateur",
          "Consultant et formateur en IA pour l'Agence de Développement de Sèmè City",
          "Des sites et des outils web, conçus et développés de bout en bout",
        ],
        stats: [
          { value: "1 153", label: "élèves initiés à l'IA" },
          { value: "91", label: "enseignants sensibilisés" },
          { value: "3", label: "prix et classements en IA" },
        ],
        cta: "Voir le portfolio ingénieur",
        href: "/ingenieur/fr/",
        photo: {
          src: "/media/personnel/seme-city-session.jpg",
          alt: "Paul KOMBETTO anime une session d'initiation à l'IA devant une classe",
          caption: "Une session d'initiation à l'IA",
        },
      },
      {
        key: "creative",
        eyebrow: "Côté créatif",
        title: "Le stratège de contenu",
        text: "Je construis le message d'une marque et je crée ce qui le porte : visuels, carrousels, vidéos courtes et plans de publication.",
        points: [
          "Quatre marques accompagnées, d'un club étudiant à un logiciel B2B",
          "Une stratégie avant chaque visuel : à qui l'on parle, et pour obtenir quoi",
          "Des contenus reliés à l'action : inscriptions, prospects, rendez-vous",
        ],
        stats: [
          { value: "+200 %", label: "de vues sur la page du Gavel Club" },
          { value: "150+", label: "inscriptions en une seule campagne" },
          { value: "70+", label: "visuels et carrousels créés" },
        ],
        cta: "Voir le portfolio créatif",
        href: "/creatif/fr/",
      },
    ],
  },
  leadership: {
    eyebrow: "Engagements",
    title: "Là où j'ai appris à diriger.",
    intro:
      "Avant d'être un titre, le leadership a été pour moi une suite de responsabilités concrètes : une équipe à faire avancer, des partenaires à convaincre, des membres à ne pas décevoir.",
    items: [
      {
        org: "AIESEC in Abomey-Calavi",
        role: "Team Leader, partenariats et développement commercial",
        years: "2024 – 2025",
        story:
          "J'ai dirigé une équipe de six membres et coordonné des projets d'engagement des jeunes. Mon rôle : trouver des organisations prêtes à soutenir nos programmes, et faire avancer l'équipe vers ses objectifs.",
        highlight: { value: "6", label: "membres dans mon équipe" },
      },
      {
        org: "NTMS Watazo 2024, AIESEC in Benin",
        role: "Logistique et partenariats, comité d'organisation",
        years: "2024",
        story:
          "Dans l'équipe qui a organisé cette conférence nationale, j'ai cherché des partenaires et préparé la logistique. J'y ai appris à démarcher, à relancer et à tenir des délais serrés.",
        highlight: { value: "80+", label: "institutions et entreprises contactées" },
      },
      {
        org: "Toastmasters Gavel Club Ganiatou Sambaou, IFRI-UAC",
        role: "Vice-Président Relations publiques",
        years: "2025",
        story:
          "J'ai géré la communication du club et ses relations avec les médias, et coordonné les membres avec le bureau. J'ai aussi animé une formation : « L'art d'écouter, la clé invisible pour captiver et convaincre son auditoire ».",
        highlight: { value: "+200 %", label: "de vues sur la page du club" },
        photo: {
          src: "/media/personnel/gavel-bureau-executif.jpg",
          alt: "Visuel du bureau exécutif du Gavel Club Ganiatou Sambaou",
        },
      },
      {
        org: "ASSECO Calavi",
        role: "Chargé de communication et d'organisation",
        years: "2024 – 2025",
        story:
          "Pour l'association des élèves et étudiants de la commune de Cobly, j'ai animé la page Facebook et organisé les assemblées et les sorties. La veille d'une sortie, une partie du bureau a voulu tout annuler : nous avons tenu notre promesse aux membres, et la sortie a bien eu lieu.",
        highlight: { value: "~20", label: "membres à la sortie maintenue" },
      },
      {
        org: "Citoyens Volontaires, JVE-UAC, Jeunes Alliés de la Nature UAC",
        role: "Bénévole pour l'environnement",
        years: "2023 – 2026",
        story:
          "Des campagnes de salubrité et de reboisement, à côté de mes études et de mon travail. Une façon simple d'agir pour l'environnement, qui rejoint mon intérêt pour une agriculture durable.",
      },
    ],
    mentorsTitle: "Ceux qui m'accompagnent",
    mentors: [
      "Un mentorat avec un professionnel basé en France, en 2025",
      "Un mentorat en cours avec un professionnel togolais basé aux États-Unis",
    ],
  },
  events: {
    eyebrow: "Conférences et voyages",
    title: "Apprendre au contact des autres.",
    intro:
      "Séminaires de leadership, forums, hackathons : chaque rencontre m'a fait grandir, et certaines m'ont fait passer la frontière.",
    kinds: {
      conference: "Leadership",
      travel: "Voyage",
      hackathon: "Hackathon",
      tech: "Tech",
    },
    items: [
      { name: "Week-Eco by Ecolotrip", place: "Kpalimé, Togo", year: "2025", kind: "travel", note: "J'y ai présenté ma serre connectée à la foire aux projets, devant des centaines de jeunes engagés pour le climat." },
      { name: "SENIA, Salon de l'entrepreneuriat numérique et de l'IA", place: "Cotonou", year: "Plusieurs éditions", kind: "tech" },
      { name: "Soutenance du mémoire devant jury", place: "IFRI-UAC, Abomey-Calavi", year: "2025", kind: "tech", note: "La serre connectée présentée et défendue devant le jury." },
      { name: "Est'Co, AIESEC in Benin", place: "Bénin", year: "2025", kind: "conference" },
      { name: "National Training Seminar, AIESEC in Nigeria", place: "Benue, Nigeria", year: "2024", kind: "travel", note: "Six jours de séminaire national de leadership, hors de mon pays." },
      { name: "UNLEASH Hack Benin", place: "Cotonou", year: "2024", kind: "hackathon", note: "Un hackathon sur le numérique au service de l'agripreneuriat des jeunes, où j'ai pitché." },
      { name: "NTMS Watazo, AIESEC in Benin", place: "Bénin", year: "2024", kind: "conference", note: "Côté organisation, dans le comité." },
      { name: "National Leadership Development Seminar, AIESEC in Benin", place: "Bénin", year: "2024", kind: "conference" },
      { name: "Conférence nationale, AIESEC in Benin", place: "Bénin", year: "2024", kind: "conference" },
      { name: "DevFest Parakou", place: "Parakou", year: "2024", kind: "tech" },
      { name: "DevFest Abomey-Calavi", place: "Abomey-Calavi", year: "2023", kind: "tech" },
      { name: "Local Induction Seminar, AIESEC", place: "Abomey-Calavi", year: "2023", kind: "conference" },
    ],
  },
  awards: {
    eyebrow: "Distinctions",
    title: "Quelques étapes qui comptent.",
    intro: "Des prix, des sélections et une bourse qui ont marqué mon parcours.",
    items: [
      {
        title: "3e prix, Benin Multimodal AI Hackathon",
        org: "SENIA 2024 · ASIN Bénin · lablab.ai",
        year: "2024",
        note: "Plus de 2 000 participants et 180 équipes.",
        photo: { src: "/media/personnel/hackathon-3e-prix.jpg", alt: "Remise du 3e prix du Benin Multimodal AI Hackathon" },
      },
      {
        title: "2e prix, concours de programmation DICDAY",
        org: "DICDAY Challenge",
        year: "2024",
        photo: { src: "/media/personnel/dicday.jpg", alt: "Distinction au DICDAY Challenge 2024" },
      },
      {
        title: "Top 10 des meilleurs participants, École d'été sur l'IA (EEIA)",
        org: "EEIA · Fondation Vallet",
        year: "2024",
        note: "Quatre semaines intensives, avec des participants de 12 pays africains.",
        photo: { src: "/media/personnel/eeia.jpg", alt: "Distinction de l'École d'été sur l'intelligence artificielle 2024" },
      },
      {
        title: "Participant sélectionné, UPG Sustainability Leadership Program",
        org: "United People Global",
        year: "2024",
        note: "Environ 500 jeunes sélectionnés dans le monde.",
      },
      {
        title: "Bourse Hubi & Vinciane pour le Nord-Bénin",
        org: "Fondation Hubi & Vinciane",
        year: "2022",
        note: "Remportée à l'issue de l'école d'été d'entrepreneuriat de Parakou, juste avant l'université.",
      },
    ],
  },
  beliefs: {
    eyebrow: "Ce qui me guide",
    title: "Ce que j'ai appris en chemin.",
    items: [
      {
        title: "Un prototype n'est pas encore une solution.",
        text: "Il le devient quand les gens peuvent se l'offrir, le comprendre et lui faire confiance. C'est pour ça que je ne sépare pas la technique de la communication.",
      },
      {
        title: "La régularité vaut plus qu'un coup d'éclat.",
        text: "Une affiche par semaine, un merci après chaque séance : c'est la constance qui a fait vivre la page du Gavel Club, pas une campagne spectaculaire.",
      },
      {
        title: "Diriger, c'est tenir sa promesse.",
        text: "Quand d'autres veulent reculer au dernier moment, le rôle du leader est de rester fidèle à ceux qui comptent sur lui, et d'en assumer le prix.",
      },
      {
        title: "Partir du terrain.",
        text: "Avant de vendre un capteur à un agriculteur, je veux savoir ce que coûte une mauvaise saison. Les meilleures idées viennent de ceux qui vivent le problème.",
      },
    ],
  },
  vision: {
    eyebrow: "Ma vision",
    title: "D'abord le terrain, ensuite le code, puis un hub.",
    text: "Mon objectif à long terme : bâtir une entreprise agricole, puis un hub agritech au Bénin, où jeunes ingénieurs, agriculteurs et investisseurs travaillent sous le même toit.",
    steps: [
      { label: "Le terrain", text: "Installer une serre et produire, pour comprendre la réalité d'une saison." },
      { label: "Le code", text: "Lui donner un système nerveux : la surveillance et l'automatisation que j'ai conçues pour mon mémoire." },
      { label: "L'entreprise", text: "Une entreprise agricole avec une vraie récolte, de vrais clients et une petite équipe." },
      { label: "Le hub", text: "Un lieu où l'on forme, où l'on teste et où l'on finance les solutions agricoles de demain." },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Parlons de ce que nous pouvons construire ensemble.",
    text: "Un projet, une opportunité, une conférence ou simplement un échange : je réponds à chaque message.",
    email: "paulkombetto1@gmail.com",
    phone: "+229 01 63 42 04 44",
    linkedinLabel: "LinkedIn",
    linkedinUrl: "https://www.linkedin.com/in/paul-kombetto",
    ctaEmail: "M'écrire",
    interestsLabel: "En dehors du travail",
    interests: ["Football", "Musique", "Voyages"],
    footer: "Paul KOMBETTO · Cotonou, Bénin",
  },
};

export default fr;
