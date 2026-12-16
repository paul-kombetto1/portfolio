import type { EngDictionary } from "@/lib/eng-types";

const fr: EngDictionary = {
  meta: {
    title: "Paul KOMBETTO · Ingénieur IoT & IA appliquée",
    description:
      "Portfolio d'ingénieur de Paul KOMBETTO : systèmes embarqués, IoT et intelligence artificielle appliquée. Onze projets, des capteurs jusqu'aux modèles d'IA.",
  },
  nav: {
    brand: "PK / ingénieur",
    links: [
      { label: "Projets", href: "#projets" },
      { label: "Compétences", href: "#competences" },
      { label: "Expérience", href: "#experience" },
      { label: "Formation", href: "#formation" },
      { label: "Distinctions", href: "#distinctions" },
      { label: "Contact", href: "#contact" },
    ],
    cvLabel: "CV",
    langLabel: "Langue",
    menuLabel: "Menu",
    closeLabel: "Fermer",
  },
  hero: {
    eyebrow: "Portfolio d'ingénieur",
    name: "Paul KOMBETTO",
    title: "Ingénieur systèmes embarqués, IoT & IA appliquée",
    summary:
      "Je conçois des systèmes qui perçoivent, analysent et agissent : du capteur branché sur un microcontrôleur jusqu'au modèle d'IA qui prend la décision. Mon terrain de prédilection : l'agriculture et les services utiles au quotidien, au Bénin.",
    availability: "Basé à Cotonou · ouvert aux opportunités en IoT et en IA",
    ctaProjects: "Voir les projets",
    ctaCv: "Télécharger le CV",
    ctaContact: "Me contacter",
    stats: [
      { value: "11", label: "projets en IA, IoT et développement" },
      { value: "17,5/20", label: "mémoire de licence : la serre connectée" },
      { value: "3e prix", label: "Benin Multimodal AI Hackathon 2024" },
      { value: "1 153", label: "élèves initiés à l'IA à Sèmè City" },
    ],
    portrait: { src: "/media/main/paul-portrait-close.jpg", alt: "Portrait de Paul KOMBETTO", label: "Paul KOMBETTO" },
  },
  featured: {
    label: "À la une",
    title: "Trois projets pour me découvrir",
    intro: "Un système IoT complet, une IA qui parle les langues du Bénin, un assistant qui rend l'administration plus simple.",
  },
  projects: {
    label: "Projets",
    title: "Tous les projets",
    intro: "Onze projets rangés en trois familles. Chaque fiche présente le problème, la solution, mon rôle et les technologies.",
    filters: { all: "Tous", ai: "Intelligence artificielle", iot: "IoT & embarqué", dev: "Développement" },
    familyLabels: { ai: "IA", iot: "IoT", dev: "Dev" },
    openLabel: "Voir le projet",
    backLabel: "Tous les projets",
    nextLabel: "Projet suivant",
    sheet: {
      setting: "Cadre",
      year: "Année",
      role: "Mon rôle",
      problem: "Le problème",
      solution: "La solution",
      contributions: "Ce que j'ai fait",
      stack: "Technologies",
      flow: "Schéma du système",
      outcome: "Résultat",
      gallery: "En images",
      video: "Démonstration",
      placeholder: "Photo à venir",
    },
    items: [
      /* ---------------- IoT ---------------- */
      {
        slug: "serre-connectee",
        family: "iot",
        featured: true,
        title: "Serre agricole connectée",
        tagline: "Surveiller et réguler automatiquement le climat d'une serre, à bas coût.",
        setting: "Mémoire de licence · IFRI-UAC",
        year: "2025",
        badge: "17,5/20",
        role: "Seul concepteur, de bout en bout",
        problem:
          "Dans une serre, la température, l'humidité de l'air, l'humidité du sol et la lumière changent vite. Les surveiller à la main prend du temps et retarde les décisions, surtout pour les petits producteurs.",
        solution:
          "Un système IoT construit autour d'un ESP32 : il mesure en continu l'environnement de la serre, déclenche automatiquement les actions nécessaires et affiche les données sur un tableau de bord.",
        contributions: [
          "Rédaction du cahier des charges technique",
          "Choix et intégration des capteurs et des relais",
          "Programmation de l'ESP32 en C/C++",
          "Logique d'automatisation à partir des mesures",
          "Tableau de bord de suivi des données",
        ],
        stack: ["ESP32", "C/C++", "DHT11", "Capteur d'humidité du sol", "LDR", "Relais", "Blynk"],
        flow: ["Capteurs", "ESP32", "Décision", "Actionneurs", "Tableau de bord"],
        outcome:
          "Mémoire noté 17,5/20, puis présenté à la Week-Eco 2025 au Togo devant des centaines de participants.",
        cover: { alt: "Prototype de la serre agricole connectée", label: "Prototype de la serre" },
        gallery: [
          { alt: "Capteurs et ESP32 câblés dans la serre", label: "Câblage : capteurs et ESP32" },
          { alt: "Tableau de bord des mesures de la serre", label: "Tableau de bord" },
          { alt: "Soutenance du mémoire à l'IFRI-UAC", label: "Soutenance à l'IFRI-UAC" },
          { alt: "Présentation de la serre à la Week-Eco 2025", label: "Week-Eco 2025, Togo" },
        ],
        video: { alt: "Démonstration de la serre en fonctionnement", label: "La serre en fonctionnement" },
      },
      {
        slug: "maison-intelligente",
        family: "iot",
        title: "Maison intelligente",
        tagline: "Une maison dont l'éclairage et la porte se pilotent tout seuls.",
        solution:
          "Un système domotique qui automatise les équipements de la maison : éclairage automatique, porte automatique et les autres fonctions de confort d'une maison connectée.",
        flow: ["Capteurs", "Microcontrôleur", "Lumière · porte"],
        cover: { alt: "Maquette de la maison intelligente", label: "Maquette de la maison" },
        gallery: [
          { alt: "Éclairage automatique de la maison intelligente", label: "Éclairage automatique" },
          { alt: "Porte automatique de la maison intelligente", label: "Porte automatique" },
        ],
        video: { alt: "Démonstration de la maison intelligente", label: "Démonstration" },
      },
      {
        slug: "surveillance-environnement",
        family: "iot",
        title: "Surveillance de l'environnement",
        tagline: "Mesurer les facteurs environnementaux directement en milieu naturel.",
        solution:
          "Un système de capteurs installé en milieu naturel, qui relève les conditions de l'environnement comme la température et l'état de l'air, pour mieux comprendre le milieu.",
        flow: ["Capteurs", "Microcontrôleur", "Mesures", "Analyse"],
        cover: { alt: "Système de surveillance installé en milieu naturel", label: "Le système sur le terrain" },
        gallery: [
          { alt: "Capteurs du système de surveillance", label: "Les capteurs" },
          { alt: "Relevés des mesures environnementales", label: "Les relevés" },
        ],
      },
      {
        slug: "arrosage-automatique",
        family: "iot",
        title: "Arrosage automatique des plantes",
        tagline: "Arroser au bon moment, sans intervention humaine.",
        setting: "Club IA/IoT de l'IFRI-UAC",
        solution:
          "Un système agritech qui déclenche automatiquement l'arrosage selon les besoins des plantes, pour économiser l'eau et le temps de l'agriculteur.",
        flow: ["Capteur", "Microcontrôleur", "Pompe", "Plantes"],
        cover: { alt: "Prototype d'arrosage automatique", label: "Prototype d'arrosage" },
        gallery: [{ alt: "Montage du système d'arrosage automatique", label: "Le montage" }],
      },

      /* ---------------- IA ---------------- */
      {
        slug: "doublage-langues-locales",
        family: "ai",
        featured: true,
        title: "Doublage vidéo en fon et en yoruba",
        tagline: "Rendre les vidéos accessibles dans les langues parlées au Bénin.",
        setting: "Benin Multimodal AI Hackathon · ASIN Bénin & lablab.ai · en équipe",
        year: "2024",
        badge: "3e prix",
        role: "Données et entraînement des modèles",
        problem:
          "Beaucoup de vidéos n'existent qu'en français ou en anglais, alors qu'une grande partie du public béninois comprend d'abord le fon ou le yoruba.",
        solution: "Une solution d'IA multimodale qui double automatiquement une vidéo en fon ou en yoruba.",
        contributions: ["Préparation et traitement des données d'entraînement", "Entraînement des modèles"],
        stack: ["IA multimodale", "Traitement de la parole", "Langues africaines"],
        outcome: "3e prix du Benin Multimodal AI Hackathon 2024.",
        cover: { alt: "Démonstration du doublage vidéo en fon et en yoruba", label: "La démonstration" },
        gallery: [
          { alt: "L'équipe pendant le hackathon", label: "L'équipe au hackathon" },
          { alt: "Remise du 3e prix", label: "Remise du prix" },
        ],
        video: { alt: "Extrait d'une vidéo doublée en fon", label: "Extrait doublé" },
      },
      {
        slug: "assistant-services-publics",
        family: "ai",
        featured: true,
        title: "Assistant IA pour les services publics",
        tagline: "Répondre aux questions des usagers béninois sur les démarches administratives.",
        setting: "Africa TechUp Tour · bootcamp data & IA",
        year: "2024",
        role: "Pipeline de données",
        problem:
          "Trouver la bonne information sur un service public (pièces à fournir, étapes, délais) prend souvent du temps et plusieurs déplacements.",
        solution:
          "Une plateforme conversationnelle basée sur le RAG (génération augmentée par récupération) : l'assistant cherche les passages utiles dans une base de documents sur les services publics, puis rédige la réponse à partir de ces sources.",
        contributions: [
          "Conception du pipeline de données de l'assistant",
          "Préparation des documents qui servent de base aux réponses",
        ],
        stack: ["RAG", "LLM", "Pipeline de données"],
        flow: ["Documents publics", "Préparation", "Indexation", "Recherche", "Réponse"],
        cover: { alt: "Interface de l'assistant pour les services publics", label: "L'interface de l'assistant" },
        gallery: [
          { alt: "Exemple de question et de réponse de l'assistant", label: "Une conversation" },
          { alt: "Présentation du projet à l'Africa TechUp Tour", label: "Africa TechUp Tour" },
        ],
      },
      {
        slug: "detection-maladies-plantes",
        family: "ai",
        title: "Détection des maladies des plantes",
        tagline: "Une application mobile qui reconnaît les maladies à partir d'une photo.",
        setting: "Club IA/IoT de l'IFRI-UAC · projet d'équipe",
        year: "2023",
        problem:
          "Repérer tôt une maladie sur une culture demande souvent l'œil d'un expert, qui n'est pas toujours disponible au bon moment.",
        solution:
          "Une application Flutter qui embarque un modèle de vision par ordinateur YOLO : on photographie la plante, l'application signale la maladie détectée.",
        contributions: [
          "Collecte et annotation du jeu de données",
          "Intégration du modèle dans l'interface de l'application",
          "Validation du prototype",
        ],
        stack: ["Flutter", "YOLO", "Vision par ordinateur"],
        flow: ["Photo", "Modèle YOLO", "Maladie détectée", "Application"],
        outcome: "Prototype agritech présenté aux étudiants et aux enseignants de l'IFRI.",
        cover: { alt: "Écran de l'application de détection des maladies", label: "L'application" },
        gallery: [
          { alt: "Annotation des images du jeu de données", label: "Annotation des données" },
          { alt: "Détection d'une maladie sur une feuille", label: "Une détection" },
        ],
      },
      {
        slug: "comportement-acheteurs",
        family: "ai",
        title: "Analyse du comportement des acheteurs",
        tagline: "Comprendre, à partir des données, ce qui pousse les clients à acheter.",
        solution:
          "Une analyse de données marketing complétée par un modèle de machine learning, pour identifier des profils et des comportements d'achat.",
        stack: ["Analyse de données", "Machine learning"],
        flow: ["Données d'achat", "Préparation", "Modèle ML", "Profils d'acheteurs"],
        cover: { alt: "Visualisation des comportements d'achat", label: "Visualisation des résultats" },
        gallery: [{ alt: "Graphiques de l'analyse des acheteurs", label: "Les graphiques" }],
      },
      {
        slug: "optimisation-parcours",
        family: "ai",
        title: "Optimisation de parcours par algorithme génétique",
        tagline: "Trouver le chemin le plus court qui passe par tous les points.",
        problem:
          "Passer par une série de points en parcourant la plus petite distance possible : c'est le problème du voyageur de commerce, qui devient vite impossible à résoudre en testant toutes les possibilités.",
        solution:
          "Un algorithme génétique fait évoluer de nombreux ordres de passage pour garder les meilleurs, et le machine learning aide à optimiser la recherche.",
        stack: ["Algorithme génétique", "Machine learning", "Optimisation"],
        flow: ["Population de parcours", "Sélection", "Croisement", "Mutation", "Meilleur parcours"],
        cover: { alt: "Visualisation du meilleur parcours trouvé", label: "Le meilleur parcours" },
        gallery: [{ alt: "Évolution de la distance au fil des générations", label: "Évolution des générations" }],
      },

      /* ---------------- Développement ---------------- */
      {
        slug: "emplois-du-temps-ifri",
        family: "dev",
        title: "Gestion des emplois du temps de l'IFRI",
        tagline: "Une application web pour planifier les cours de l'institut.",
        setting: "IFRI-UAC",
        role: "Chef de projet",
        solution:
          "Une application web qui centralise la création et la consultation des emplois du temps de l'IFRI.",
        contributions: [
          "Direction du projet en tant que chef de projet",
          "Organisation et coordination de l'équipe de développement",
        ],
        stack: ["Application web", "Gestion de projet"],
        cover: { alt: "Interface de l'application des emplois du temps", label: "L'application" },
        gallery: [
          { alt: "Vue d'un emploi du temps", label: "Un emploi du temps" },
          { alt: "L'équipe du projet", label: "L'équipe" },
        ],
      },
      {
        slug: "plateforme-ecoresponsable",
        family: "dev",
        title: "Plateforme de financement de projets écoresponsables",
        tagline: "Quand l'IA repère les problèmes d'une ville et les transforme en projets à financer.",
        setting: "Hackathon climat et écotourisme · en équipe",
        problem:
          "Beaucoup de problèmes environnementaux d'une ville sont signalés sur les réseaux sociaux sans jamais devenir des projets concrets.",
        solution:
          "Une plateforme de financement participatif pour les projets de la ville. Une IA analyse les réseaux sociaux (publications et tendances), repère les problèmes qui reviennent et crée automatiquement des projets que les citoyens peuvent financer.",
        stack: ["Web", "IA", "Scraping"],
        flow: ["Réseaux sociaux", "Scraping", "Détection par l'IA", "Projet créé", "Financement citoyen"],
        cover: { alt: "Page d'accueil de la plateforme", label: "La plateforme" },
        gallery: [
          { alt: "Un projet proposé au financement", label: "Une fiche projet" },
          { alt: "L'équipe pendant le hackathon", label: "L'équipe au hackathon" },
        ],
      },
    ],
  },
  skills: {
    label: "Compétences",
    title: "Ma boîte à outils",
    groups: [
      { title: "Langages", items: ["Python", "C/C++", "Java"] },
      {
        title: "Embarqué & IoT",
        items: ["Arduino", "ESP32", "Capteurs et actionneurs", "Relais", "Protocoles sans fil", "Blynk", "RTOS", "VHDL / FPGA"],
      },
      {
        title: "IA & données",
        items: ["Machine learning", "Vision par ordinateur (YOLO)", "RAG et LLM", "Algorithmes génétiques", "Analyse de données", "Scraping"],
      },
      { title: "Développement", items: ["Flutter", "Applications web", "Trello", "Slack"] },
      {
        title: "Méthodes",
        items: ["Gestion de projet", "Coordination d'équipe", "Formation et vulgarisation de l'IA", "Expliquer la technique aux décideurs"],
      },
    ],
  },
  experience: {
    label: "Expérience",
    title: "Expérience",
    items: [
      {
        role: "Consultant et formateur en IA",
        org: "Agence de Développement de Sèmè City",
        place: "Bénin",
        period: "Octobre 2026 — aujourd'hui",
        points: [
          "Initiation des élèves à l'intelligence artificielle et à ses usages",
          "Sensibilisation des enseignants à l'IA",
          "Animation de sessions dans des établissements de 8 communes du Bénin",
        ],
        metrics: [
          { value: "1 153", label: "élèves initiés" },
          { value: "91", label: "enseignants sensibilisés" },
          { value: "16", label: "sessions" },
          { value: "15", label: "établissements" },
          { value: "8", label: "communes" },
        ],
        media: { alt: "Session d'initiation à l'IA dans un établissement scolaire", label: "Une session d'initiation à l'IA" },
      },
      {
        role: "Stagiaire IA appliquée",
        org: "Tout-Talent",
        place: "Cotonou",
        period: "Mars — juin 2025",
        points: [
          "Analyse des données utilisateurs et produit pour repérer les leviers de croissance",
          "Traduction des architectures techniques en recommandations claires pour les décideurs",
        ],
      },
      {
        role: "Stagiaire systèmes embarqués et IA",
        org: "Benin Excellence",
        place: "Abomey-Calavi",
        period: "Juillet — août 2024",
        points: [
          "Prototypage de systèmes embarqués avec Arduino et Python, du câblage aux tests",
          "Mise en œuvre d'algorithmes de machine learning sur des problèmes d'ingénierie",
        ],
        media: { alt: "Prototype réalisé pendant le stage chez Benin Excellence", label: "Un prototype du stage" },
      },
    ],
  },
  education: {
    label: "Formation",
    title: "Formation",
    degree: {
      title: "Licence en systèmes embarqués et IoT",
      school: "IFRI, Université d'Abomey-Calavi",
      period: "2022 — 2025",
      details: ["Moyenne générale : 15,21/20", "Mémoire : 17,5/20, la serre agricole connectée"],
      coursesTitle: "Cours principaux",
      courses: ["Microcontrôleurs", "RTOS", "VHDL / FPGA", "IoT et protocoles sans fil", "C/C++", "Python", "Java", "Statistiques", "Gestion de projet"],
      media: { alt: "Remise du diplôme ou soutenance à l'IFRI", label: "IFRI-UAC" },
    },
    certsTitle: "Certifications et programmes",
    certs: [
      { title: "Introduction to Programming the Internet of Things", issuer: "UC Irvine · Coursera", year: "2023" },
      { title: "AI Summer School", issuer: "EEIA · Fondation Vallet", year: "2024" },
      { title: "Africa TechUp Tour, bootcamp data & IA", issuer: "iSheero", year: "2024" },
    ],
  },
  awards: {
    label: "Distinctions",
    title: "Distinctions",
    items: [
      {
        rank: "3e prix",
        title: "Benin Multimodal AI Hackathon",
        org: "ASIN Bénin · lablab.ai",
        year: "2024",
        note: "Doublage vidéo en fon et en yoruba",
        media: { alt: "Remise du 3e prix du Benin Multimodal AI Hackathon", label: "Remise du prix" },
      },
      {
        rank: "2e prix",
        title: "Concours de programmation DICDAY",
        org: "DICDAY Challenge",
        year: "2024",
        media: { alt: "Remise du 2e prix du concours DICDAY", label: "Remise du prix" },
      },
      {
        rank: "Top 10",
        title: "AI Summer School",
        org: "EEIA · Fondation Vallet",
        year: "2024",
        note: "Parmi les 10 meilleurs participants",
        media: { alt: "Photo de l'AI Summer School EEIA", label: "AI Summer School" },
      },
    ],
    eventsTitle: "Événements tech",
    events: [
      "Présentation de la serre connectée à la Week-Eco, Togo, 2025",
      "Soutenance du mémoire devant jury, IFRI-UAC, 2025",
      "DevFest Parakou, 2024",
      "DevFest Abomey-Calavi, 2023",
    ],
  },
  contact: {
    label: "Contact",
    title: "Un projet IoT ou IA en tête ?",
    text: "Collaboration, mission ou poste : écrivez-moi, je réponds rapidement.",
    email: "paulkombetto1@gmail.com",
    emailLabel: "Email",
    linkedinLabel: "LinkedIn",
    linkedinUrl: "https://www.linkedin.com/in/paul-kombetto",
    locationLabel: "Localisation",
    location: "Cotonou, Bénin",
    languagesLabel: "Langues",
    languages: "Français (langue maternelle) · Anglais (B2, EF SET)",
    cvLabel: "Télécharger le CV",
  },
  footer: { note: "Paul KOMBETTO · Portfolio d'ingénieur", backToTop: "Haut de page" },
};

export default fr;
