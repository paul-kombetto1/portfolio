import type { PersoDictionary } from "@/lib/personnel-types";

const en: PersoDictionary = {
  meta: {
    title: "Paul KOMBETTO · Engineer, communicator, community leader",
    description:
      "The personal site of Paul KOMBETTO: his story, his technical side, his creative side, his community commitments, conferences, awards and his vision for agritech in Benin.",
  },
  nav: {
    brand: "Paul KOMBETTO",
    links: [
      { label: "My story", href: "#story" },
      { label: "What I do", href: "#sides" },
      { label: "Commitments", href: "#leadership" },
      { label: "Conferences", href: "#events" },
      { label: "Awards", href: "#awards" },
      { label: "Contact", href: "#contact" },
    ],
    langLabel: "Language",
    menuLabel: "Menu",
    closeLabel: "Close",
  },
  hero: {
    eyebrow: "Engineer · Communicator · Community leader",
    name: "Paul KOMBETTO",
    title: "I connect *technology* with the people who *need* it.",
    intro:
      "An engineer in embedded systems and IoT, I build solutions, I make them understood, and I work so that young people in my country have their place in what is being built.",
    ctaStory: "Read my story",
    ctaContact: "Get in touch",
    stats: [
      { value: "3+", label: "years of experience in AI" },
      { value: "18+", label: "projects in AI, IoT, automation and software" },
      { value: "Top 10", label: "AI Summer School (EEIA) 2024" },
      { value: "3rd prize", label: "Benin Multimodal AI Hackathon 2024" },
    ],
    portrait: { src: "/media/personnel/portrait-nb.webp", alt: "Black and white portrait of Paul KOMBETTO" },
    tags: ["Benin", "IoT and AI", "Marketing", "Leadership", "Agritech"],
  },
  story: {
    eyebrow: "My story",
    title: "It all started with one question: how can I help my parents?",
    paragraphs: [
      "I grew up in northern Benin, in a farming family. Every year my parents gave everything to their fields, and every year the harvest was smaller than their effort. Missing rain, crop diseases, problems discovered too late.",
      "I was able to study thanks to the support of a humanitarian foundation. I chose embedded systems and IoT at IFRI, University of Abomey-Calavi. For my thesis, I designed, alone, a connected greenhouse for smallholder farmers.",
      "Along the way, I understood that a good solution is not enough: people need to understand it and want to adopt it. That is why I also work on communication and marketing, and why I volunteer in organisations where you learn to bring people together.",
      "Today, I share my time between technology, communication and teaching. And I keep the same direction: one day, to build a place in Benin where farmers, engineers and investors work together.",
    ],
    quote: "Technology only has an impact if the people who need it can use it.",
    photo: { src: "/media/personnel/portrait-couleur.webp", alt: "Colour portrait of Paul KOMBETTO in a shirt" },
  },
  sides: {
    eyebrow: "What I do",
    title: "Two crafts, one thread.",
    intro:
      "On one side, I build technology. On the other, I make it clear and desirable. Each side has its own portfolio, with the projects in detail.",
    items: [
      {
        key: "tech",
        eyebrow: "Technical side",
        title: "The AI and IoT engineer",
        text: "I design connected systems and AI applications that are useful in the field, and I train others in these technologies.",
        points: [
          "A connected greenhouse for smallholder farmers, designed alone from start to finish",
          "An app that detects plant diseases with computer vision",
          "AI consultant and trainer for the Sèmè City Development Agency",
          "Websites and web tools, designed and built end to end",
        ],
        stats: [
          { value: "1,153", label: "students introduced to AI" },
          { value: "91", label: "teachers trained" },
          { value: "3", label: "AI prizes and rankings" },
        ],
        cta: "See the engineering portfolio",
        href: "/ingenieur/en/",
        photo: {
          src: "/media/personnel/seme-city-session.jpg",
          alt: "Paul KOMBETTO leading an introduction to AI session in front of a class",
          caption: "An introduction to AI session",
        },
      },
      {
        key: "creative",
        eyebrow: "Creative side",
        title: "The content strategist",
        text: "I build a brand's message and create what carries it: visuals, carousels, short videos and publishing plans.",
        points: [
          "Four brands supported, from a student club to B2B software",
          "A strategy before every visual: who we are talking to, and to achieve what",
          "Content connected to action: sign-ups, leads, meetings",
        ],
        stats: [
          { value: "+200%", label: "more views on the Gavel Club page" },
          { value: "150+", label: "sign-ups from a single campaign" },
          { value: "70+", label: "visuals and carousels created" },
        ],
        cta: "See the creative portfolio",
        href: "/creatif/en/",
      },
    ],
  },
  leadership: {
    eyebrow: "Commitments",
    title: "Where I learned to lead.",
    intro:
      "Before being a title, leadership was for me a series of concrete responsibilities: a team to move forward, partners to convince, members not to let down.",
    items: [
      {
        org: "AIESEC in Abomey-Calavi",
        role: "Team Leader, Partnerships and Business Development",
        years: "2024 – 2025",
        story:
          "I led a team of six members and coordinated youth engagement projects. My job: find organisations ready to support our programmes, and move the team towards its goals.",
        highlight: { value: "6", label: "members in my team" },
      },
      {
        org: "NTMS Watazo 2024, AIESEC in Benin",
        role: "Logistics and partnerships, organising committee",
        years: "2024",
        story:
          "In the team that organised this national conference, I looked for partners and prepared the logistics. I learned to reach out, follow up and meet tight deadlines.",
        highlight: { value: "80+", label: "institutions and companies contacted" },
      },
      {
        org: "Toastmasters Gavel Club Ganiatou Sambaou, IFRI-UAC",
        role: "Vice-President of Public Relations",
        years: "2025",
        story:
          "I managed the club's communication and media relations, and coordinated members with the executive office. I also led a training session: \"The art of listening, the invisible key to captivate and convince your audience\".",
        highlight: { value: "+200%", label: "more views on the club page" },
        photo: {
          src: "/media/personnel/gavel-bureau-executif.jpg",
          alt: "Visual of the Gavel Club Ganiatou Sambaou executive office",
        },
      },
      {
        org: "ASSECO Calavi",
        role: "Communication and Organisation Officer",
        years: "2024 – 2025",
        story:
          "For the association of pupils and students from the commune of Cobly, I ran the Facebook page and organised assemblies and outings. On the eve of an outing, part of the board wanted to cancel everything: we kept our promise to the members, and the outing went ahead.",
        highlight: { value: "~20", label: "members at the outing we kept" },
      },
      {
        org: "Citoyens Volontaires, JVE-UAC, Jeunes Alliés de la Nature UAC",
        role: "Environmental volunteer",
        years: "2023 – 2026",
        story:
          "Clean-up and tree-planting campaigns, alongside my studies and my work. A simple way to act for the environment, which connects with my interest in sustainable agriculture.",
      },
    ],
    mentorsTitle: "The people who guide me",
    mentors: [
      "A mentorship with a professional based in France, in 2025",
      "An ongoing mentorship with a Togolese professional based in the United States",
    ],
  },
  events: {
    eyebrow: "Conferences and travel",
    title: "Learning from others.",
    intro:
      "Leadership seminars, forums, hackathons: every gathering helped me grow, and some took me across borders.",
    kinds: {
      conference: "Leadership",
      travel: "Travel",
      hackathon: "Hackathon",
      tech: "Tech",
    },
    items: [
      { name: "Week-Eco by Ecolotrip", place: "Kpalimé, Togo", year: "2025", kind: "travel", note: "I presented my connected greenhouse at the project fair, in front of hundreds of young climate activists." },
      { name: "SENIA, Digital Entrepreneurship and AI Fair", place: "Cotonou", year: "Several editions", kind: "tech" },
      { name: "Bachelor's thesis defence before a jury", place: "IFRI-UAC, Abomey-Calavi", year: "2025", kind: "tech", note: "The connected greenhouse, presented and defended before the jury." },
      { name: "Est'Co, AIESEC in Benin", place: "Benin", year: "2025", kind: "conference" },
      { name: "National Training Seminar, AIESEC in Nigeria", place: "Benue, Nigeria", year: "2024", kind: "travel", note: "Six days of national leadership seminar, outside my country." },
      { name: "UNLEASH Hack Benin", place: "Cotonou", year: "2024", kind: "hackathon", note: "A hackathon on digital solutions for youth agripreneurship, where I pitched." },
      { name: "NTMS Watazo, AIESEC in Benin", place: "Benin", year: "2024", kind: "conference", note: "On the organising side, in the committee." },
      { name: "National Leadership Development Seminar, AIESEC in Benin", place: "Benin", year: "2024", kind: "conference" },
      { name: "National Conference, AIESEC in Benin", place: "Benin", year: "2024", kind: "conference" },
      { name: "DevFest Parakou", place: "Parakou", year: "2024", kind: "tech" },
      { name: "DevFest Abomey-Calavi", place: "Abomey-Calavi", year: "2023", kind: "tech" },
      { name: "Local Induction Seminar, AIESEC", place: "Abomey-Calavi", year: "2023", kind: "conference" },
    ],
  },
  awards: {
    eyebrow: "Awards",
    title: "A few milestones that matter.",
    intro: "Prizes, selections and a scholarship that shaped my path.",
    items: [
      {
        title: "3rd Prize, Benin Multimodal AI Hackathon",
        org: "SENIA 2024 · ASIN Benin · lablab.ai",
        year: "2024",
        note: "More than 2,000 participants and 180 teams.",
        photo: { src: "/media/personnel/hackathon-3e-prix.jpg", alt: "3rd prize award at the Benin Multimodal AI Hackathon" },
      },
      {
        title: "2nd Prize, DICDAY programming contest",
        org: "DICDAY Challenge",
        year: "2024",
        photo: { src: "/media/personnel/dicday.jpg", alt: "Award at the DICDAY Challenge 2024" },
      },
      {
        title: "Top 10 Best Participants, AI Summer School (EEIA)",
        org: "EEIA · Fondation Vallet",
        year: "2024",
        note: "Four intensive weeks, with participants from 12 African countries.",
        photo: { src: "/media/personnel/eeia.jpg", alt: "AI Summer School 2024 award" },
      },
      {
        title: "Selected Participant, UPG Sustainability Leadership Program",
        org: "United People Global",
        year: "2024",
        note: "About 500 young people selected worldwide.",
      },
      {
        title: "Hubi & Vinciane North Benin Scholarship",
        org: "Hubi & Vinciane Foundation",
        year: "2022",
        note: "Won at the end of the entrepreneurship summer school in Parakou, just before university.",
      },
    ],
  },
  beliefs: {
    eyebrow: "What guides me",
    title: "What I have learned along the way.",
    items: [
      {
        title: "A prototype is not yet a solution.",
        text: "It becomes one when people can afford it, understand it and trust it. That is why I do not separate engineering from communication.",
      },
      {
        title: "Consistency beats a one-off splash.",
        text: "One poster a week, a thank-you after every session: consistency is what kept the Gavel Club page alive, not a spectacular campaign.",
      },
      {
        title: "Leading means keeping your promise.",
        text: "When others want to step back at the last minute, a leader stays true to the people who count on them, and carries the cost.",
      },
      {
        title: "Start from the ground.",
        text: "Before selling a sensor to a farmer, I want to know what a bad season costs. The best ideas come from those who live the problem.",
      },
    ],
  },
  vision: {
    eyebrow: "My vision",
    title: "First the ground, then the code, then a hub.",
    text: "My long-term goal: build an agricultural company, then an agritech hub in Benin, where young engineers, farmers and investors work under the same roof.",
    steps: [
      { label: "The ground", text: "Set up a greenhouse and produce, to understand the reality of a season." },
      { label: "The code", text: "Give it a nervous system: the monitoring and automation I designed for my thesis." },
      { label: "The company", text: "An agricultural company with a real harvest, real customers and a small team." },
      { label: "The hub", text: "A place to train, test and fund the agricultural solutions of tomorrow." },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk about what we can build together.",
    text: "A project, an opportunity, a conference or simply a conversation: I answer every message.",
    email: "paulkombetto1@gmail.com",
    phone: "+229 01 63 42 04 44",
    linkedinLabel: "LinkedIn",
    linkedinUrl: "https://www.linkedin.com/in/paul-kombetto",
    ctaEmail: "Email me",
    interestsLabel: "Outside work",
    interests: ["Football", "Music", "Travel"],
    footer: "Paul KOMBETTO · Cotonou, Benin",
  },
};

export default en;
