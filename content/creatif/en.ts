import type { CreaDictionary } from "@/lib/creatif-types";

const en: CreaDictionary = {
  meta: {
    title: "Paul KOMBETTO · Digital marketing, strategy and creative",
    description:
      "Marketing and creative portfolio of Paul KOMBETTO: content strategy, positioning, B2B prospecting and visual design for brands and communities.",
  },
  nav: {
    brand: "PK / creative",
    links: [
      { label: "Method", href: "#method" },
      { label: "Case studies", href: "#work" },
      { label: "Work", href: "#gallery" },
      { label: "Skills", href: "#skills" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
    langLabel: "Language",
    menuLabel: "Menu",
    closeLabel: "Close",
  },
  hero: {
    eyebrow: "Digital marketing · Strategy · Creative",
    name: "Paul KOMBETTO",
    title: "I make brands *clear*, *visible* and *consistent*.",
    intro:
      "Content strategist and visual creator. I start from what the brand needs to achieve, I build the message, then I create what carries it: from the publishing plan to the poster.",
    ctaWork: "See the case studies",
    ctaContact: "Get in touch",
    scrollHint: "Scroll",
    portraitAlt: "Black and white portrait of Paul KOMBETTO",
  },
  stats: {
    title: "Results, not just visuals.",
    items: [
      { value: "+200%", label: "more views on the Gavel Club page", source: "Gavel Club" },
      { value: "150+", label: "sign-ups from a single campaign", source: "Tout-Talent" },
      { value: "70+", label: "visuals and carousels created", source: "4 brands" },
      { value: "7", label: "videos produced", source: "Reels and spots" },
    ],
  },
  method: {
    eyebrow: "Method",
    title: "Strategy first. Visuals second.",
    intro:
      "A beautiful visual that serves no goal is quickly forgotten. Every piece starts with one simple question: what does the brand need to achieve? Be known, reassure, recruit, sell.",
    steps: [
      {
        num: "01",
        title: "Understand",
        text: "I listen to the brand, its customers and its market. I look for the real problem before looking for an idea.",
      },
      {
        num: "02",
        title: "Position",
        text: "I define who we are talking to, what they should remember and why they should choose this brand over another.",
      },
      {
        num: "03",
        title: "Plan",
        text: "I choose the channels, the topics and the publishing rhythm. Consistency builds trust.",
      },
      {
        num: "04",
        title: "Create",
        text: "I produce the visuals, carousels and short videos, with an identity people recognise at first glance.",
      },
      {
        num: "05",
        title: "Convert",
        text: "I connect content to action: sign-ups, leads, meetings. Content attracts, relationships close.",
      },
      {
        num: "06",
        title: "Measure",
        text: "I look at what works and what does not. I keep, I adjust, I go again.",
      },
    ],
  },
  cases: {
    eyebrow: "Case studies",
    title: "Four brands, four ways to get known.",
    intro: "For each one: the starting challenge, the strategy, the results and the published visuals.",
    labels: {
      context: "Context",
      challenge: "Challenge",
      strategy: "Strategy",
      results: "Results",
      lesson: "What I took away",
      carousel: "Anatomy of a carousel",
      slide: "Slide",
    },
    items: [
      {
        slug: "gavel-club",
        org: "gavel",
        orgName: "Gavel Club Ganiatou Sambaou",
        year: "2025",
        role: "Vice-President of Public Relations",
        title: "Keeping a community alive, every week.",
        tagline: "Public speaking and leadership club affiliated with Toastmasters, in Abomey-Calavi.",
        context:
          "The Gavel Club Ganiatou Sambaou brings together students who want to learn public speaking and leadership. The club lives through its sessions: no audience, no club.",
        challenge:
          "Make very busy students want to come every week, and keep the connection alive from one session to the next.",
        strategy: [
          "A fixed meeting point: one poster per session, published a few days ahead, with the theme, the speaker, the date and the venue.",
          "An engagement loop: a thank-you after every session, already announcing the next date.",
          "A presence between sessions: a motivational quote every Monday, and messages for key moments (8 March, Eid al-Fitr, Independence Day).",
          "One single identity, blue and burgundy, with the same banner on every post, so the club is recognised at first glance.",
        ],
        results: [
          { value: "+200%", label: "more views on the club page compared with before" },
          { value: "28", label: "posts in seven months, all with the same identity" },
        ],
        lesson: "Consistency beats a one-off splash.",
        extra: "I also led one of the club's training sessions: \"The art of listening, the invisible key to captivate and convince your audience\".",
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
        title: "Making tech recruitment easy to understand.",
        tagline: "Recruitment platform dedicated to IT and digital marketing profiles, in Cotonou.",
        context:
          "Tout-Talent speaks to two audiences at once: companies hiring tech profiles, and talents looking for a job.",
        challenge:
          "Show recruiters at a glance what the platform brings them, while publishing new job offers every week to attract candidates.",
        strategy: [
          "Two audiences, two messages: time saved and vetted talents for recruiters, the week's job offers for candidates.",
          "Talk about the pain before the product: the frustrations of IT recruiters, the mistakes that drive good developers away.",
          "One fixed format for every job or internship offer, recognisable from one post to the next.",
          "Carousels that tell a problem in several steps, then bring the solution.",
          "User data to see what attracts people and adjust the messages.",
        ],
        results: [
          { value: "150+", label: "sign-ups on the platform from a single campaign" },
          { value: "18", label: "posts in two months, including two videos" },
        ],
        lesson: "When you talk about the customer's pain, they listen.",
        featuredIds: ["tt-2025-04-09_1", "tt-2025-03-19_2", "tt-2025-04-14_1", "tt-2025-05-05_1", "tt-2025-04-02_1", "tt-solution"],
        carousel: {
          slideIds: ["tt-carousel-1", "tt-carousel-2", "tt-carousel-3", "tt-carousel-4", "tt-carousel-5"],
          title: "\"3 frustrations of IT recruiters\"",
          intro: "A carousel built like a conversation: name the problem, unpack it, then bring the answer. The slides are in French, as published.",
          notes: [
            { title: "The hook", text: "Name the recruiter's pain on the very first image, so they recognise themselves." },
            { title: "Problem 1", text: "Too many off-target applications: a concrete, numbered fact every recruiter has lived." },
            { title: "Problem 2", text: "Weeks lost for a single profile: we show what the problem costs." },
            { title: "Problem 3", text: "The best talents do not reply: the frustration goes up a notch." },
            { title: "The solution", text: "Tout-Talent only arrives now, with pre-vetted talents and a clear call to action." },
          ],
        },
      },
      {
        slug: "liam-partners",
        org: "liam",
        orgName: "LIAM Partners",
        year: "2025",
        role: "Content creation and brand identity",
        title: "Introducing an international business firm.",
        tagline: "A firm connecting companies, investors and project owners between Africa and the rest of the world.",
        context:
          "LIAM Partners supports companies, investors, project owners and distributors, with one vision: to make Africa a global business hub.",
        challenge:
          "Make it clear on LinkedIn who the firm is, who it works for and why people should trust it.",
        strategy: [
          "Tell the brand as a thread, one visual at a time: the mission, the vision, the audience, the services, then the team.",
          "Build trust: the partner network, a client testimonial, the geographic presence.",
          "Move to action: a call for business partners and clear support offers.",
          "A consistent visual system, blue and teal, with the same contact banner on every visual.",
        ],
        results: [
          { value: "16", label: "visuals for a complete brand introduction" },
          { value: "1", label: "consistent visual identity, from the first visual to the last" },
        ],
        lesson: "Before selling, a brand must clearly say who it is.",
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
        title: "Explaining B2B software without jargon.",
        tagline: "Custom digital solutions for businesses, including FluidPay, for staff and payroll management.",
        context:
          "KAWA SERVICES builds custom digital solutions. FluidPay, its staff and payroll management solution, is designed for small and medium businesses.",
        challenge:
          "Payroll software is not easy to make appealing. We had to start from the teams' real problems rather than from features.",
        strategy: [
          "Start from daily life: month-end, mistakes, reminders, before talking about the product.",
          "A six-step carousel to show FluidPay in practice: prepare, approve, pay, track.",
          "Brand content for credibility: technology that serves the business, solutions designed for each company.",
          "Connect content to prospecting: target the right sectors, find the decision-makers, personalise the message, follow up.",
        ],
        results: [
          { value: "6", label: "slides to explain a product end to end" },
          { value: "B2B", label: "content connected to a prospecting approach" },
        ],
        lesson: "Content gets attention. Relationships create opportunities.",
        featuredIds: ["kawa-2026-09-17_1", "kawa-2026-09-07_1", "kawa-2026-09-10_1", "kawa-2026-09-15_fluidpay_1", "kawa-2026-09-22_1"],
        carousel: {
          slideIds: ["kawa-carousel-1", "kawa-carousel-2", "kawa-carousel-3", "kawa-carousel-4", "kawa-carousel-5", "kawa-carousel-6"],
          title: "\"How FluidPay works\"",
          intro: "A product explained as a journey: each slide answers a single question. The slides are in French, as published.",
          notes: [
            { title: "The promise", text: "Say straight away what changes: monthly payroll, from start to finish." },
            { title: "Prepare", text: "Everything starts in one place: site, assignment, attendance." },
            { title: "Approve", text: "Internal control without chasing people: approval levels, signatories." },
            { title: "Pay", text: "Payment goes out right away, through Mobile Money. Not tomorrow, now." },
            { title: "Track", text: "Every transaction stays visible: full history, traceability." },
            { title: "The close", text: "From the first need to the last record, then the invitation to discover FluidPay." },
          ],
        },
      },
    ],
  },
  gallery: {
    eyebrow: "Work",
    title: "What I have created.",
    intro: "Posters, posts, carousels and short videos, published for brands and communities. Filter, click, zoom in.",
    all: "All",
    categories: {
      events: "Events",
      moments: "Moments",
      recruitment: "Recruitment",
      brand: "Brand messages",
      identity: "Brand identity",
      carousel: "Carousels",
      video: "Videos",
    },
    orgs: {
      gavel: "Gavel Club",
      touttalent: "Tout-Talent",
      liam: "LIAM Partners",
      kawa: "KAWA SERVICES",
      autre: "Personal work",
    },
    more: "Show more work",
    close: "Close",
    prev: "Previous",
    next: "Next",
    videoLabel: "Video",
  },
  skills: {
    eyebrow: "Skills",
    title: "Think like a strategist. Deliver like a creative.",
    intro: "Marketing that works needs both: knowing where to go, and knowing how to build what gets you there.",
    groups: [
      {
        title: "Strategy and business",
        items: [
          "Brand positioning",
          "Content strategy",
          "Editorial planning",
          "Storytelling",
          "B2B prospecting",
          "CRM and sales follow-up",
          "Data analysis",
          "A/B testing",
        ],
      },
      {
        title: "Creative",
        items: ["Visual identity", "Posters and posts", "Carousels", "Short videos", "Job offers", "Copywriting"],
      },
      {
        title: "Communication",
        items: ["Public speaking", "Session facilitation", "Public relations", "Team coordination"],
      },
      {
        title: "Tools",
        items: ["Canva", "AI tools", "Microsoft Office", "Google Workspace", "Trello", "Slack"],
      },
    ],
  },
  about: {
    eyebrow: "About",
    title: "An engineer who chose to make things clear.",
    paragraphs: [
      "I did not come to marketing through a traditional path. I hold a degree in embedded systems and IoT from IFRI-UAC.",
      "Working with tech startups, I learned that a good solution is not enough: people need to understand it, see it and want to try it.",
      "Since then, I connect products with their audience. I understand the technology, and I speak the customer's language. That is what lets me explain software, a platform or a service to the people who need to adopt it.",
    ],
    signature: "Make it clear. Publish consistently. Connect content to action.",
    education: [
      "Digital Marketing, FORCE-N Senegal (UN-CHK), 2025",
      "Community Management, 2024",
      "B.Sc. in Embedded Systems and IoT, IFRI-UAC, 2025",
    ],
  },
  services: {
    eyebrow: "What I do",
    title: "What I can do for your brand.",
    items: [
      { title: "Content strategy", text: "Clarify the message, choose the topics, the channels and the publishing rhythm." },
      { title: "Visual design", text: "Posts, carousels, event posters, job offers, short videos." },
      { title: "Page management", text: "LinkedIn and Facebook, with an identity people recognise." },
      { title: "From content to prospecting", text: "Connect what you publish to business opportunities, all the way to the meeting." },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Got a brand that needs to be known? Let's talk.",
    text: "I answer every message. Tell me in two lines what your brand needs to achieve.",
    email: "paulkombetto1@gmail.com",
    phone: "+229 01 63 42 04 44",
    linkedinLabel: "LinkedIn",
    linkedinUrl: "https://www.linkedin.com/in/paul-kombetto",
    ctaEmail: "Email me",
    footer: "Paul KOMBETTO · Digital marketing, strategy and creative",
  },
};

export default en;
