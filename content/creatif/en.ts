import type { CreaDictionary } from "@/lib/creatif-types";

const en: CreaDictionary = {
  meta: {
    title: "Paul KOMBETTO · Digital marketing, strategy and creative",
    description:
      "Marketing and creative portfolio of Paul KOMBETTO: content strategy, positioning, B2B prospecting, and visual and video content for brands and communities.",
  },
  nav: {
    brand: "PK / creative",
    links: [
      { label: "What I do", href: "#expertise" },
      { label: "Method", href: "#method" },
      { label: "Case studies", href: "#work" },
      { label: "Work", href: "#creation" },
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
  expertise: {
    eyebrow: "What I do",
    title: "Think the brand. Make it visible. Help it grow.",
    intro:
      "A brand needs three things: knowing what to say, showing it consistently, and turning attention into results. I do all three.",
    pillars: [
      {
        num: "01",
        title: "Shape the strategy",
        text: "I clarify what the brand should say, to whom, on which channels and how often.",
        items: ["Brand positioning", "Content strategy", "Editorial planning", "Storytelling", "Data analysis", "A/B testing"],
      },
      {
        num: "02",
        title: "Create the content",
        text: "I make what carries the message, with an identity people recognise at first glance.",
        items: ["Visual identity", "Posters and posts", "Carousels", "Short videos", "Job offers", "Copywriting"],
      },
      {
        num: "03",
        title: "Grow the brand",
        text: "I connect what we publish to results: sign-ups, leads, meetings.",
        items: [
          "LinkedIn and Facebook page management",
          "B2B prospecting",
          "CRM and sales follow-up",
          "Public relations",
          "Public speaking",
          "Team coordination",
        ],
      },
    ],
    toolsLabel: "My tools",
    tools: ["Canva", "AI tools", "Microsoft Office", "Google Workspace", "Trello", "Slack"],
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
    intro: "A short summary of each assignment. Open the full case study to see the challenge, the strategy, the results and every visual.",
    labels: {
      context: "Context",
      challenge: "Challenge",
      strategy: "Strategy",
      results: "Results",
      lesson: "What I took away",
      readMore: "Read the full case study",
      back: "Back to case studies",
      visuals: "Visuals created",
      videos: "Videos",
      next: "Next case study",
      role: "My role",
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
        summary:
          "Making very busy students want to come every week. One poster per session, a thank-you after every meeting and a single identity kept the page alive all year.",
        headlineResult: 0,
        coverIds: ["gavel-2025-03-15_1", "gavel-2025-07-24_1"],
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
      },
      {
        slug: "tout-talent",
        org: "touttalent",
        orgName: "Tout-Talent",
        year: "2025",
        role: "AI & Tech Applied Growth Intern",
        title: "Making tech recruitment easy to understand.",
        tagline: "Recruitment platform dedicated to IT and digital marketing profiles, in Cotonou.",
        summary:
          "Speaking to two audiences at once: recruiters and talents. Messages that start from the recruiter's pain, job offers in one fixed format, and carousels that tell a problem, then its solution.",
        headlineResult: 0,
        coverIds: ["tt-2025-04-09_1", "tt-2025-04-14_1"],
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
      },
      {
        slug: "liam-partners",
        org: "liam",
        orgName: "LIAM Partners",
        year: "2025",
        role: "Content creation and brand identity",
        title: "Introducing an international business firm.",
        tagline: "A firm connecting companies, investors and project owners between Africa and the rest of the world.",
        summary:
          "Making it clear on LinkedIn who the firm is and why people should trust it. The brand told one visual at a time: the mission, the services, the team, then the call for partners.",
        headlineResult: 0,
        coverIds: ["liam-notre-mission", "liam-nos-services"],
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
      },
      {
        slug: "kawa-services",
        org: "kawa",
        orgName: "KAWA SERVICES",
        year: "2026",
        role: "Growth Management Intern",
        title: "Explaining B2B software without jargon.",
        tagline: "Custom digital solutions for businesses, including FluidPay, for staff and payroll management.",
        summary:
          "Making payroll software appealing. Starting from the teams' real problems rather than from features, explaining the product step by step, and connecting content to prospecting.",
        headlineResult: 1,
        coverIds: ["kawa-2026-09-17_1", "kawa-2026-09-07_1"],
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
      },
    ],
  },
  creation: {
    eyebrow: "Work",
    title: "What I create.",
    intro: "What was published, and what gets prepared before every post.",
    publishedLabel: "Published",
    behindLabel: "The work behind it",
    behindIntro:
      "What you don't see on a page, but what makes it work. These drafts show my working formats; the brands and figures are fictional.",
    sampleBadge: "Fictional example",
    visuals: {
      title: "Visual design",
      text: "Event posters, brand posts, job offers and carousel slides, published for four brands. Most are in French, as published.",
      all: "All brands",
      more: "Show all visuals",
      less: "Show less",
    },
    videos: {
      title: "Video",
      text: "Short reels and spots to announce an event, present an offer or get a message across.",
    },
    carousels: {
      title: "Carousels",
      text: "A carousel is built like a conversation. Each slide has one job, and makes you want to swipe to the next.",
      steps: [
        { num: "01", title: "The hook", text: "Name the reader's pain on the very first slide, so they recognise themselves." },
        { num: "02", title: "The problem", text: "Unpack it with a concrete fact they have already lived." },
        { num: "03", title: "What it costs", text: "Show the time, money or opportunities lost." },
        { num: "04", title: "The solution", text: "Bring the brand in only now, as the expected answer." },
        { num: "05", title: "The action", text: "End with a clear call: sign up, get in touch, find out more." },
      ],
    },
    calendar: {
      title: "Editorial calendar",
      text: "One planned publishing week: a channel, a format and a goal for every topic.",
      brand: "Typical week · Fictional brand",
      headers: ["Day", "Channel", "Format", "Topic", "Goal"],
      rows: [
        { day: "Monday", channel: "LinkedIn", format: "Quote", topic: "The line that kicks off the week", goal: "Visibility" },
        { day: "Tuesday", channel: "Facebook", format: "Poster", topic: "Saturday's workshop announcement", goal: "Sign-ups" },
        { day: "Wednesday", channel: "LinkedIn", format: "Carousel", topic: "3 mistakes beginners make", goal: "Engagement" },
        { day: "Thursday", channel: "Facebook", format: "Short video", topic: "A client tells their before / after", goal: "Trust" },
        { day: "Friday", channel: "LinkedIn", format: "Text post", topic: "Behind the scenes with the team", goal: "Closeness" },
        { day: "Saturday", channel: "Facebook", format: "Photos", topic: "Thank you to the workshop participants", goal: "Loyalty" },
      ],
    },
    persona: {
      title: "Persona",
      text: "Before writing, I describe the person we are talking to: what they want, what blocks them, what makes them decide.",
      name: "HR manager, 30",
      fields: [
        { label: "Their goal", value: "Hire a reliable tech profile, fast." },
        { label: "Their frustration", value: "Dozens of off-target applications to sort." },
        { label: "Where they get information", value: "LinkedIn, professional WhatsApp groups." },
        { label: "What makes them decide", value: "Concrete proof and a quick contact." },
        { label: "Key message", value: "\"Vetted profiles, in a few days.\"" },
      ],
    },
    brief: {
      title: "Campaign brief",
      text: "One page to align everyone before creating: what we want to achieve, with whom, and how we will know it worked.",
      campaign: "\"Back to school\" campaign · Fictional brand",
      fields: [
        { label: "Goal", value: "Fill the seats of the back-to-school training." },
        { label: "Audience", value: "Young graduates looking for a first job." },
        { label: "Key message", value: "An in-demand skill, in six weeks." },
        { label: "Proof", value: "Testimonials from past participants." },
        { label: "Formats", value: "1 poster, 1 carousel, 2 short videos." },
        { label: "Call to action", value: "Sign up before the deadline." },
        { label: "Metric", value: "Number of sign-ups." },
      ],
    },
    dashboard: {
      title: "Results tracking",
      text: "Every month, I look at what works and what does not, then I adjust the plan.",
      period: "Monthly review · Fictional figures",
      kpis: [
        { label: "Reach", value: "12,400", trend: "+18%" },
        { label: "Engagement rate", value: "6.2%", trend: "+1.4 pt" },
        { label: "Link clicks", value: "540", trend: "+22%" },
        { label: "Sign-ups", value: "87", trend: "+31%" },
      ],
      keepLabel: "Keep",
      keep: "\"Problem, then solution\" carousels: they get the most saves.",
      adjustLabel: "Adjust",
      adjust: "Post videos in the evening rather than in the morning.",
    },
    orgs: {
      gavel: "Gavel Club",
      touttalent: "Tout-Talent",
      liam: "LIAM Partners",
      kawa: "KAWA SERVICES",
      autre: "Personal work",
    },
    close: "Close",
    prev: "Previous",
    next: "Next",
    videoLabel: "Video",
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
