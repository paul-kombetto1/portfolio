import type { EngDictionary } from "@/lib/eng-types";

const fr: EngDictionary = {
  meta: {
    title: "Paul KOMBETTO · Consultant-formateur en IA et transformation digitale",
    description:
      "Portfolio de Paul KOMBETTO, consultant-formateur en IA et transformation digitale : intelligence artificielle, automatisation, IoT et développement, en dix-huit projets.",
  },
  nav: {
    brand: "PK / consultant",
    links: [
      { label: "Projets", href: "#projets" },
      { label: "Compétences", href: "#competences" },
      { label: "Expérience", href: "#experience" },
      { label: "Formation", href: "#formation" },
      { label: "Distinctions", href: "#distinctions" },
      { label: "Contact", href: "#contact" },
    ],
    langLabel: "Langue",
    menuLabel: "Menu",
    closeLabel: "Fermer",
  },
  hero: {
    eyebrow: "Consultant · Formateur · Ingénieur",
    name: "Paul KOMBETTO",
    title: "Consultant-formateur en *intelligence artificielle* et *transformation digitale*",
    summary:
      "J'accompagne les organisations et les entreprises dans l'adoption de l'intelligence artificielle et leur transformation digitale : formation des équipes, automatisation des processus et conception de solutions sur mesure. Ingénieur en systèmes embarqués et IoT de formation, je relie la stratégie au terrain, du capteur jusqu'au modèle d'IA.",
    availability: "Basé à Cotonou · disponible pour des missions de conseil, de formation et d'accompagnement",
    ctaProjects: "Voir les projets",
    ctaContact: "Me contacter",
    stats: [
      { value: "3+", label: "ans d'expérience en IA" },
      { value: "18+", label: "projets en IA, IoT, automatisation et développement" },
      { value: "Top 10", label: "École d'Été sur l'IA (EEIA) 2024" },
      { value: "3e prix", label: "Benin Multimodal AI Hackathon 2024" },
    ],
    portrait: { src: "/media/main/paul-portrait-close.jpg", alt: "Portrait de Paul KOMBETTO", label: "Paul KOMBETTO" },
    orgsLabel: "Ils ont jalonné mon parcours",
    orgs: ["Sèmè City", "Tout-Talent", "Benin Excellence", "IFRI · UAC", "Fondation Vallet", "iSheero", "ASIN Bénin", "lablab.ai", "UC Irvine"],
  },
  projects: {
    label: "Projets",
    title: "Mes *projets*",
    countLabel: "projets, quatre domaines",
    intro: "Une sélection de dix-huit projets répartis en quatre domaines. Chaque fiche présente le problème, la solution, mon rôle et les technologies.",
    groups: [
      { family: "ai", title: "Intelligence artificielle", intro: "Vision par ordinateur, traitement de la langue et analyse de données, appliqués à des besoins concrets." },
      { family: "auto", title: "Automatisation IA", intro: "Des processus d'entreprise qui tournent seuls, avec Zapier, Make et Claude." },
      { family: "iot", title: "IoT & systèmes embarqués", intro: "Des capteurs, des microcontrôleurs et des systèmes qui agissent sur le terrain." },
      { family: "dev", title: "Développement web", intro: "Des sites et des applications pour présenter, apprendre, organiser et financer." },
    ],
    familyLabels: { ai: "Intelligence artificielle", iot: "IoT & embarqué", dev: "Développement web", auto: "Automatisation IA" },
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
      illustrationNote: "Visuels d'illustration : photos libres de droits et maquettes recréées pour présenter le projet.",
      illustrationText: "Illustration",
    },
    items: [
      /* ---------------- IoT ---------------- */
      {
        slug: "serre-connectee",
        family: "iot",
        title: "Serre agricole connectée",
        tagline: "Surveiller et réguler automatiquement le climat d'une serre, à bas coût.",
        setting: "Mémoire de licence · IFRI-UAC",
        year: "2025",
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
          "Mémoire de licence présenté à la Week-Eco 2025 au Togo, devant des centaines de participants.",
        cover: { src: "/media/ingenieur/projets/serre-cover.jpg", alt: "Serre de cultures maraîchères", label: "Une serre maraîchère", illustration: true, credit: "Photo : Ummigarba · CC BY-SA 4.0 · Wikimedia Commons" },
        gallery: [
          { src: "/media/ingenieur/projets/serre-dashboard.jpg", alt: "Tableau de bord de la serre : température, humidités, luminosité et actionneurs", label: "Tableau de bord", illustration: true },
          { src: "/media/ingenieur/projets/serre-esp32.jpg", alt: "Carte ESP32 montée sur une plaque d'essai", label: "La carte ESP32", illustration: true, credit: "Photo : DavesCodeMusings · CC0 · Wikimedia Commons" },
          { src: "/media/ingenieur/projets/serre-sol.jpg", alt: "Courbe de l'humidité du sol avec les arrosages déclenchés", label: "Humidité du sol et arrosages", illustration: true },
        ],
      },
      {
        slug: "maison-intelligente",
        family: "iot",
        title: "Maison intelligente",
        tagline: "Une maison dont l'éclairage et la porte se pilotent tout seuls.",
        solution:
          "Un système domotique qui automatise les équipements de la maison : éclairage automatique, porte automatique et les autres fonctions de confort d'une maison connectée.",
        flow: ["Capteurs", "Microcontrôleur", "Lumière · porte"],
        cover: { src: "/media/ingenieur/projets/maison-plan.jpg", alt: "Plan de la maison avec capteurs, lumières et porte automatique", label: "Capteurs et automatismes", illustration: true },
        gallery: [
          { src: "/media/ingenieur/projets/maison-breadboard.jpg", alt: "Prototype électronique sur plaque d'essai", label: "Prototype sur plaque d'essai", illustration: true, credit: "Photo : RetroEditor · CC BY-SA 4.0 · Wikimedia Commons" },
          { src: "/media/ingenieur/projets/maison-app.jpg", alt: "Application mobile de contrôle de la maison", label: "L'application de contrôle", illustration: true },
        ],
      },
      {
        slug: "surveillance-environnement",
        family: "iot",
        title: "Surveillance de l'environnement",
        tagline: "Mesurer les facteurs environnementaux directement en milieu naturel.",
        solution:
          "Un système de capteurs installé en milieu naturel, qui relève les conditions de l'environnement comme la température et l'état de l'air, pour mieux comprendre le milieu.",
        flow: ["Capteurs", "Microcontrôleur", "Mesures", "Analyse"],
        cover: { src: "/media/ingenieur/projets/env-cover.jpg", alt: "Nœud de capteurs sans fil installé dans un champ", label: "Capteurs sur le terrain", illustration: true, credit: "Photo : Stephan Brosnan, CSIRO · CC BY 3.0 · Wikimedia Commons" },
        gallery: [
          { src: "/media/ingenieur/projets/env-capteurs.jpg", alt: "Installation de capteurs dans le sol", label: "Installation des capteurs", illustration: true, credit: "Photo : UBC Micrometeorology · CC BY 2.0 · Wikimedia Commons" },
          { src: "/media/ingenieur/projets/env-releves.jpg", alt: "Relevés de température, d'humidité et de qualité de l'air sur 7 jours", label: "Relevés sur 7 jours", illustration: true },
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
        cover: { src: "/media/ingenieur/projets/arrosage-cover.jpg", alt: "Système d'arrosage goutte à goutte dans un jardin", label: "Arrosage goutte à goutte", illustration: true, credit: "Photo : Shixart1985 · CC BY 2.0 · Wikimedia Commons" },
        gallery: [
          { src: "/media/ingenieur/projets/arrosage-courbe.jpg", alt: "Humidité du sol et déclenchements de la pompe", label: "Quand la pompe se déclenche", illustration: true },
          { src: "/media/ingenieur/projets/arrosage-goutte.jpg", alt: "Goutte-à-goutte et paillage sur une culture", label: "Goutte-à-goutte et paillage", illustration: true, credit: "Photo : Vis M · CC BY-SA 4.0 · Wikimedia Commons" },
        ],
      },

      /* ---------------- IA ---------------- */
      {
        slug: "doublage-langues-locales",
        family: "ai",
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
        cover: { src: "/media/ingenieur/projets/doublage-interface.jpg", alt: "Interface de doublage : vidéo, transcription et voix en fon et en yoruba", label: "La chaîne de doublage", illustration: true },
        gallery: [
          { src: "/media/ingenieur/projets/doublage-courbes.jpg", alt: "Courbes de perte pendant l'entraînement des modèles", label: "Courbes d'apprentissage", illustration: true },
          { src: "/media/ingenieur/projets/doublage-micro.jpg", alt: "Microphone de studio pour l'enregistrement de voix", label: "Données vocales", illustration: true, credit: "Photo : rawpixel · CC0" },
        ],
      },
      {
        slug: "assistant-services-publics",
        family: "ai",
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
        cover: { src: "/media/ingenieur/projets/rag-chat.jpg", alt: "Conversation avec l'assistant sur une démarche d'état civil", label: "Une conversation", illustration: true },
        gallery: [
          { src: "/media/ingenieur/projets/rag-architecture.jpg", alt: "Architecture RAG : préparation des documents puis réponse sourcée", label: "L'architecture RAG", illustration: true },
          { src: "/media/ingenieur/projets/rag-recherche.jpg", alt: "Passages retrouvés et leur score de similarité", label: "La recherche des passages", illustration: true },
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
        cover: { src: "/media/ingenieur/projets/plantes-app.jpg", alt: "Application mobile qui encadre les zones malades d'une feuille", label: "L'application", illustration: true, credit: "Feuille : Francisco Sautua · CC BY-SA 4.0 · Wikimedia Commons" },
        gallery: [
          { src: "/media/ingenieur/projets/plantes-annotation.jpg", alt: "Images de feuilles annotées pour l'entraînement", label: "Annotation des données", illustration: true, credit: "Photos : F. Sautua, Chroanch (CC BY-SA 4.0), Clemson University (CC BY 3.0) · Wikimedia Commons" },
          { src: "/media/ingenieur/projets/plantes-metriques.jpg", alt: "Précision, perte et matrice de confusion du modèle YOLO", label: "Performances du modèle", illustration: true },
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
        cover: { src: "/media/ingenieur/projets/acheteurs-segments.jpg", alt: "Nuage de points des quatre profils d'acheteurs", label: "Quatre profils d'acheteurs", illustration: true },
        gallery: [
          { src: "/media/ingenieur/projets/acheteurs-donnees.jpg", alt: "Extrait du jeu de données clients", label: "Le jeu de données", illustration: true },
          { src: "/media/ingenieur/projets/acheteurs-variables.jpg", alt: "Importance des variables et méthode du coude", label: "Variables et nombre de groupes", illustration: true },
        ],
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
        cover: { src: "/media/ingenieur/projets/parcours-carte.jpg", alt: "Meilleur parcours trouvé pour 34 points", label: "Le meilleur parcours", illustration: true },
        gallery: [
          { src: "/media/ingenieur/projets/parcours-convergence.jpg", alt: "Distance du meilleur parcours au fil des générations", label: "Convergence de l'algorithme", illustration: true },
          { src: "/media/ingenieur/projets/parcours-generations.jpg", alt: "Parcours de la première et de la dernière génération", label: "Avant et après", illustration: true },
        ],
      },

      /* ---------------- Développement ---------------- */
      {
        slug: "site-kiriwi",
        family: "dev",
        title: "Site de l'agence Kiriwi",
        tagline: "Le site bilingue d'une agence d'automatisation et d'agents IA.",
        setting: "Kiriwi · automatisation et agents IA",
        year: "2026",
        role: "Conception et réalisation du site",
        problem:
          "L'automatisation et les agents IA restent abstraits pour beaucoup d'entreprises. Le site devait montrer à quoi ils servent, métier par métier, et donner envie de prendre rendez-vous.",
        solution:
          "Un site en français et en anglais, avec des schémas animés, une démonstration, un explorateur par métier et des fiches qui expliquent chaque système. Un petit assistant répond aux questions, et un formulaire de six champs permet de réserver un diagnostic.",
        contributions: [
          "Structure des pages et parcours du visiteur jusqu'à la réservation",
          "Schémas animés et explorateur sur six métiers",
          "Assistant de questions-réponses, à partir de réponses écrites à l'avance",
          "Version anglaise complète",
        ],
        stack: ["HTML / CSS", "JavaScript", "Site bilingue", "GitHub Pages"],
        outcome: "Le site est en ligne en français et en anglais.",
        cover: { src: "/media/ingenieur/projets/kiriwi-accueil.jpg", alt: "Page d'accueil du site Kiriwi", label: "L'accueil" },
        gallery: [
          { src: "/media/ingenieur/projets/kiriwi-systemes.jpg", alt: "Page qui présente les systèmes construits", label: "Les systèmes" },
          { src: "/media/ingenieur/projets/kiriwi-diagnostic.jpg", alt: "Formulaire de réservation d'un diagnostic", label: "La réservation" },
        ],
      },
      {
        slug: "simulateur-examen",
        family: "dev",
        title: "Plateforme de préparation à un examen",
        tagline: "Apprendre, s'entraîner et passer des examens blancs en conditions réelles.",
        setting: "Projet personnel",
        year: "2026",
        role: "Conception et réalisation",
        problem:
          "Relire un cours ne suffit pas pour réussir un examen chronométré. Il faut s'entraîner au bon rythme, comprendre ses erreurs et y revenir au bon moment.",
        solution:
          "Deux applications web complémentaires. La première fait apprendre le cours en leçons courtes, avec des exercices interactifs. La seconde simule l'examen : 40 questions, un chronomètre, puis une correction détaillée qui renvoie aux notions à revoir.",
        contributions: [
          "27 leçons en 5 parties, avec exercices et quiz récapitulatifs",
          "20 simulations de 40 questions, plus un mode qui crée de nouvelles questions à chaque lancement",
          "Correction expliquée et score par matière",
          "Révision espacée : les erreurs reviennent après un, deux, puis quatre jours",
        ],
        stack: ["JavaScript", "HTML / CSS", "Révision espacée", "GitHub Pages"],
        flow: ["Leçons", "Exercices", "Examen blanc", "Correction", "Révision des erreurs"],
        outcome: "Une préparation complète, du cours à l'examen blanc, utilisable dans le navigateur sans créer de compte.",
        cover: { src: "/media/ingenieur/projets/examen-question.jpg", alt: "Une question de l'examen blanc avec le chronomètre et la grille de progression", label: "L'examen blanc" },
        gallery: [
          { src: "/media/ingenieur/projets/examen-resultats.jpg", alt: "Exemple de résultat avec le score par matière et les notions à revoir", label: "Un exemple de résultat" },
          { src: "/media/ingenieur/projets/examen-lecons.jpg", alt: "Liste des parties du cours avec la progression", label: "Les leçons" },
        ],
      },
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
        cover: { src: "/media/ingenieur/projets/edt-semaine.jpg", alt: "Vue de la semaine dans l'application des emplois du temps", label: "La vue de la semaine", illustration: true },
        gallery: [
          { src: "/media/ingenieur/projets/edt-formulaire.jpg", alt: "Formulaire de programmation d'un cours avec détection de conflit", label: "Programmer un cours", illustration: true },
          { src: "/media/ingenieur/projets/edt-mobile.jpg", alt: "Emploi du temps consulté sur téléphone", label: "Sur téléphone", illustration: true },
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
        cover: { src: "/media/ingenieur/projets/eco-accueil.jpg", alt: "Page d'accueil de la plateforme de financement", label: "La plateforme", illustration: true },
        gallery: [
          { src: "/media/ingenieur/projets/eco-detection.jpg", alt: "Problèmes détectés par l'IA sur les réseaux sociaux", label: "La détection par l'IA", illustration: true },
          { src: "/media/ingenieur/projets/eco-projet.jpg", alt: "Fiche d'un projet en cours de financement", label: "Une fiche projet", illustration: true },
        ],
      },
      {
        slug: "portfolio-bilingue",
        family: "dev",
        title: "Ce portfolio, en français et en anglais",
        tagline: "Le site que vous êtes en train de visiter.",
        setting: "Projet personnel",
        year: "2026",
        role: "Conception et réalisation",
        problem:
          "Présenter des projets très différents, de l'IA à l'IoT, à des personnes qui n'ont que quelques minutes et pas toujours un profil technique.",
        solution:
          "Un site qui range les projets en quatre domaines et donne à chacun une fiche construite sur le même plan : le problème, la solution, mon rôle et le résultat. Il existe en deux langues et s'adapte au téléphone.",
        contributions: [
          "Architecture du contenu et identité visuelle",
          "Une fiche par projet, générée à partir d'un contenu structuré",
          "Versions française et anglaise",
          "Mise en ligne automatique à chaque modification",
        ],
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "GitHub Actions"],
        flow: ["Contenu FR et EN", "Next.js", "Pages statiques", "GitHub Actions", "En ligne"],
        outcome: "Un site rapide, facile à mettre à jour et disponible en deux langues.",
        cover: { src: "/media/ingenieur/projets/portfolio-accueil.jpg", alt: "Page d'accueil du portfolio", label: "L'accueil" },
        gallery: [
          { src: "/media/ingenieur/projets/portfolio-projets.jpg", alt: "Section des projets rangés par domaine", label: "Les projets par domaine" },
          { src: "/media/ingenieur/projets/portfolio-mobile.jpg", alt: "Le portfolio sur téléphone", label: "Sur téléphone" },
        ],
      },
      {
        slug: "site-narratif-anniversaire",
        family: "dev",
        title: "Site narratif pour un anniversaire",
        tagline: "Un cadeau numérique : une histoire à parcourir, en images et en musique.",
        setting: "Projet privé",
        role: "Conception et réalisation",
        problem:
          "Offrir un message d'anniversaire plus marquant qu'une carte ou qu'un simple texto.",
        solution:
          "Une petite expérience web qui se découvre au défilement, comme une histoire en plusieurs scènes, avec des animations, de la musique et des gestes à faire à l'écran. Le contenu reste privé : les images de cette page sont des illustrations.",
        contributions: [
          "Découpage du récit en scènes",
          "Animations liées au défilement et interactions tactiles",
          "Musique synchronisée avec le parcours",
          "Conception pensée d'abord pour le téléphone",
        ],
        stack: ["HTML / CSS", "JavaScript", "Animation", "Audio"],
        outcome: "Une expérience personnelle, offerte sous la forme d'un simple lien.",
        cover: { src: "/media/ingenieur/projets/celebration-scene.jpg", alt: "Illustration d'une scène étoilée avec une enveloppe et un lecteur de musique", label: "Une scène du récit", illustration: true },
        gallery: [
          { src: "/media/ingenieur/projets/celebration-mobile.jpg", alt: "Illustration de trois scènes sur téléphone", label: "Le récit sur téléphone", illustration: true },
        ],
      },
      /* ---------------- Automatisation IA ---------------- */
      {
        slug: "certificats-automatiques",
        family: "auto",
        title: "Certificats envoyés automatiquement après une conférence",
        tagline: "Le participant évalue la conférence, il reçoit son certificat dans la foulée.",
        setting: "Conférence d'une organisation",
        role: "Conception et mise en place de l'automatisation",
        problem:
          "Après une conférence, préparer et envoyer un certificat à chaque participant prend des heures : copier les noms, remplir le modèle, exporter, envoyer un par un.",
        solution:
          "Une automatisation Zapier de bout en bout : dès qu'un participant remplit le formulaire d'évaluation, son certificat est généré à son nom à partir d'un modèle, converti en PDF et envoyé par e-mail.",
        contributions: [
          "Conception du parcours : évaluation, certificat, envoi",
          "Modèle de certificat avec champs remplis automatiquement",
          "Configuration du workflow Zapier et des messages",
          "Tests avant l'événement",
        ],
        stack: ["Zapier", "Formulaire en ligne", "Modèle de document", "PDF", "E-mail"],
        flow: ["Formulaire d'évaluation", "Zapier", "Certificat au nom du participant", "PDF", "E-mail"],
        outcome: "Chaque participant reçoit son certificat sans aucune action manuelle, et l'évaluation de la conférence est remplie en échange.",
        cover: { src: "/media/ingenieur/projets/cert-workflow.jpg", alt: "Workflow Zapier : formulaire, certificat, PDF, e-mail", label: "Le workflow Zapier", illustration: true },
        gallery: [
          { src: "/media/ingenieur/projets/cert-modele.jpg", alt: "Modèle de certificat avec les champs remplis automatiquement", label: "Le modèle de certificat", illustration: true },
          { src: "/media/ingenieur/projets/cert-email.jpg", alt: "E-mail reçu par le participant avec son certificat en PDF", label: "L'e-mail reçu", illustration: true },
        ],
      },
      {
        slug: "crm-statut-prospects",
        family: "auto",
        title: "Statut des prospects mis à jour dans le CRM",
        tagline: "Un prospect répond : sa fiche change de statut toute seule.",
        setting: "Prospection commerciale",
        role: "Conception et mise en place de l'automatisation",
        problem:
          "Quand les réponses des prospects arrivent par e-mail, il faut penser à mettre le CRM à jour à la main. Des réponses passent à travers et le pipeline n'est plus fiable.",
        solution:
          "Un workflow Zapier surveille les réponses aux messages de prospection : il vérifie que l'expéditeur est bien un prospect, retrouve sa fiche dans le CRM et passe son statut à « A répondu ».",
        contributions: [
          "Définition des statuts du pipeline",
          "Workflow Zapier avec filtre sur les prospects",
          "Recherche et mise à jour de la fiche dans le CRM",
        ],
        stack: ["Zapier", "CRM", "E-mail"],
        flow: ["Réponse d'un prospect", "Filtre", "Fiche CRM retrouvée", "Statut mis à jour"],
        outcome: "Le pipeline reste à jour en temps réel, sans saisie manuelle.",
        cover: { src: "/media/ingenieur/projets/crm-workflow.jpg", alt: "Workflow Zapier : réponse, filtre, fiche CRM, statut", label: "Le workflow Zapier", illustration: true },
        gallery: [
          { src: "/media/ingenieur/projets/crm-pipeline.jpg", alt: "Pipeline du CRM avec un prospect passé à « A répondu »", label: "Le pipeline mis à jour", illustration: true },
        ],
      },
      {
        slug: "suivi-leads-claude",
        family: "auto",
        title: "Suivi quotidien des leads avec Make et Claude",
        tagline: "Chaque matin, l'IA passe le CRM en revue et dit qui relancer.",
        setting: "Gestion commerciale",
        role: "Conception et mise en place de l'automatisation",
        problem:
          "Savoir chaque jour quels leads relancer demande de relire l'historique de chacun. Sans ce tri, des opportunités refroidissent.",
        solution:
          "Un scénario Make se lance chaque matin : il lit les leads ouverts dans le CRM et confie leur analyse à Claude, qui indique l'état de chaque lead, ceux à relancer et un message de relance. Le scénario crée les tâches et envoie un rapport du jour.",
        contributions: [
          "Scénario Make planifié chaque matin",
          "Consigne d'analyse donnée à Claude",
          "Création des tâches de relance dans le CRM",
          "Rapport quotidien des leads à traiter",
        ],
        stack: ["Make", "Claude (IA)", "CRM", "E-mail"],
        flow: ["Chaque matin", "CRM", "Analyse par Claude", "Relances", "Rapport du jour"],
        outcome: "Chaque matin, la liste des leads à relancer est prête, avec les messages déjà préparés.",
        cover: { src: "/media/ingenieur/projets/make-scenario.jpg", alt: "Scénario Make : planification, CRM, Claude, routeur, relances et rapport", label: "Le scénario Make", illustration: true },
        gallery: [
          { src: "/media/ingenieur/projets/make-rapport.jpg", alt: "Rapport du matin : leads à relancer et messages préparés", label: "Le rapport du matin", illustration: true },
        ],
      },
    ],
  },
  skills: {
    label: "Compétences",
    title: "Ma *boîte à outils*",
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
      { title: "Automatisation IA", items: ["Zapier", "Make", "Claude", "CRM"] },
      {
        title: "Méthodes",
        items: ["Gestion de projet", "Coordination d'équipe", "Formation et vulgarisation de l'IA", "Expliquer la technique aux décideurs"],
      },
    ],
  },
  experience: {
    label: "Expérience",
    title: "Expérience *professionnelle*",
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
        media: { src: "/media/ingenieur/experience/seme-city-session.jpg", alt: "Paul KOMBETTO anime une session d'initiation à l'IA devant une classe", label: "Une session d'initiation à l'IA" },
      },
      {
        role: "Chargé de l'IA appliquée et de la croissance",
        org: "Tout-Talent",
        place: "Cotonou",
        period: "Mars — juin 2025",
        points: [
          "Analyse des données utilisateurs et produit pour repérer les leviers de croissance",
          "Traduction des architectures techniques en recommandations claires pour les décideurs",
        ],
      },
      {
        role: "Apprenti systèmes embarqués et IA",
        org: "Benin Excellence",
        place: "Abomey-Calavi",
        period: "Juillet — août 2024",
        points: [
          "Prototypage de systèmes embarqués avec Arduino et Python, du câblage aux tests",
          "Mise en œuvre d'algorithmes de machine learning sur des problèmes d'ingénierie",
        ],
        media: { src: "/media/ingenieur/experience/arduino-uno.jpg", alt: "Carte Arduino Uno", label: "Prototypage avec Arduino", illustration: true, credit: "Photo : Nick Hubbard · CC BY 2.0 · Wikimedia Commons" },
      },
    ],
  },
  education: {
    label: "Formation",
    title: "Formation et *certifications*",
    degree: {
      title: "Licence en systèmes embarqués et IoT",
      school: "IFRI, Université d'Abomey-Calavi",
      period: "2022 — 2025",
      details: ["Mémoire : la serre agricole connectée"],
      coursesTitle: "Cours principaux",
      courses: ["Microcontrôleurs", "RTOS", "VHDL / FPGA", "IoT et protocoles sans fil", "C/C++", "Python", "Java", "Statistiques", "Gestion de projet"],
      media: { src: "/media/ingenieur/formation/licence.jpg", alt: "Synthèse de la licence en systèmes embarqués et IoT", label: "IFRI-UAC", illustration: true },
    },
    certsTitle: "Certification",
    certs: [],
    programsTitle: "Programmes intensifs",
    programs: [
      {
        code: "PRG-01",
        title: "École d'Été sur l'Intelligence Artificielle (EEIA)",
        org: "Fondation Vallet · Bénin",
        period: "Juillet — Août 2024",
        format: "4 semaines · 75 % de pratique",
        points: [
          "Formation intensive en intelligence artificielle",
          "Programmation, machine learning et électronique embarquée",
          "Projets pratiques tout au long du programme",
        ],
        highlight: "Classé dans le Top 10 des meilleurs participants de l'édition 2024",
      },
      {
        code: "PRG-02",
        title: "Africa TechUp Tour, bootcamp data & IA",
        org: "iSheero · Cotonou",
        period: "Septembre 2024",
        format: "5 jours · experts internationaux",
        points: [
          "Bootcamp intensif animé par des experts internationaux",
          "Data engineering, analyse de données et data science",
          "Infrastructure cloud",
        ],
        highlight: "Projet réalisé : un assistant IA (RAG) pour les services publics béninois",
      },
      {
        code: "CERT-01",
        kind: "certification",
        title: "An Introduction to Programming the Internet of Things (IoT)",
        org: "University of California, Irvine · Coursera",
        period: "2023",
        format: "Spécialisation en ligne · 6 cours",
        points: [
          "Fondamentaux de l'IoT et des systèmes embarqués",
          "Arduino et programmation en C : lecture de capteurs, pilotage d'actionneurs",
          "Raspberry Pi et Python : broches GPIO, signaux PWM, interfaces",
          "Projet final : concevoir et programmer un objet connecté complet",
        ],
        highlight: "Programme conçu par l'Université de Californie à Irvine (UC Irvine)",
      },
    ],
  },
  awards: {
    label: "Distinctions",
    title: "Distinctions et *événements*",
    items: [
      {
        rank: "3e prix",
        title: "Benin Multimodal AI Hackathon",
        org: "SENIA 2024 · ASIN Bénin · lablab.ai",
        year: "2024",
        note: "Doublage vidéo en fon et en yoruba",
        media: { src: "/media/ingenieur/distinctions/hackathon-3e-prix.jpg", alt: "Paul KOMBETTO et son équipe reçoivent le chèque du 3e prix du Hackathon IA", label: "Remise du 3e prix", credit: "Photo : Bénin Numérique · Flickr" },
      },
      {
        rank: "2e prix",
        title: "Concours de programmation DICDAY",
        org: "DICDAY Challenge",
        year: "2024",
        media: { src: "/media/ingenieur/distinctions/dicday.jpg", alt: "Illustration d'un concours de programmation", label: "Concours de programmation", illustration: true },
      },
      {
        rank: "Top 10",
        title: "AI Summer School",
        org: "EEIA · Fondation Vallet",
        year: "2024",
        note: "Parmi les 10 meilleurs participants",
        media: { src: "/media/ingenieur/distinctions/eeia.jpg", alt: "Les quatre semaines de l'École d'Été sur l'IA", label: "École d'Été sur l'IA", illustration: true },
      },
    ],
    eventsTitle: "Événements tech",
    events: [
      "SENIA, Salon de l'entrepreneuriat numérique et de l'IA, Cotonou : plusieurs éditions",
      "Présentation de la serre connectée à la Week-Eco, Togo, 2025",
      "Soutenance du mémoire devant jury, IFRI-UAC, 2025",
      "DevFest Parakou, 2024",
      "DevFest Abomey-Calavi, 2023",
    ],
  },
  contact: {
    label: "Contact",
    title: "Un projet technologique, de *transformation digitale* ou d'IA ?",
    copyLabel: "Copier l'adresse",
    copiedLabel: "Adresse copiée",
    text: "Parlons-en. Écrivez-moi, je réponds rapidement.",
    email: "paulkombetto1@gmail.com",
    emailLabel: "Email",
    linkedinLabel: "LinkedIn",
    linkedinUrl: "https://www.linkedin.com/in/paul-kombetto",
    locationLabel: "Localisation",
    location: "Cotonou, Bénin",
    languagesLabel: "Langues",
    languages: "Français (langue maternelle) · Anglais (B2, EF SET)",
  },
  footer: { note: "Paul KOMBETTO · Consultant-formateur en IA et transformation digitale", backToTop: "Haut de page" },
};

export default fr;
