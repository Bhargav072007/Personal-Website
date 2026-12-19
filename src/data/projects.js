import { BIRTHDAYS_CELEBRATED, LINKS, AROGI } from "./site.js";

// Seven core projects. The first six keep every field from the published
// ProjectsSection.jsx (0b3136c) under `original`; case-study text is added
// alongside, never in place of it. The retired live-events product concept is intentionally
// not part of the portfolio.

export const PROJECTS = [
  {
    slug: "verres",
    title: "VerRes",
    tag: "Research tooling | HackPSU",
    kicker: "Does the source actually support the sentence that cites it?",
    year: "Fall 2026",
    description:
      "A pre-submission integrity check for research papers. It resolves every reference, compares metadata, retrieves the cited passage and links each finding to its evidence.",
    image: "https://img.youtube.com/vi/q8G0PFyWCZo/hqdefault.jpg",
    imageAlt: "Frame from the VerRes demo video",
    team: "Bhargav Malluvajhula and Sachkirat Singh Pardesi",
    context: "HackPSU Fall 2026, Research Track. Also submitted to Build With AI: Basics and NextSpark Hacks.",
    award: null,
    links: [
      { label: "Open VerRes", href: LINKS.verresApp, primary: true },
      { label: "Sample report", href: LINKS.verresSample },
      { label: "Watch demo", href: LINKS.verresVideo, video: true },
      { label: "Devpost", href: LINKS.verresDevpost },
      { label: "Source code", href: LINKS.verresRepo },
    ],
    featured: true,
  },
  {
    slug: "quantum-assisted-assurance",
    title: "Quantum-Assisted Assurance",
    tag: "Quantum | Thesis",
    year: "2026",
    description:
      "A research initiative focused on algorithmic modeling, simulation, and performance analysis of quantum systems for autonomous aviation assurance.",
    bullets: [
      "Quantum computing and systems modeling",
      "Simulation and performance analysis",
      "Assurance-focused thinking for autonomous systems",
      "Thesis-oriented research direction",
    ],
    image: "/assets/base44/qaa-1.png",
    gallery: ["/assets/base44/qaa-1.png", "/assets/base44/qaa-2.png", "/assets/base44/qaa-3.png"],
    links: [
      { label: "Visit Website", href: LINKS.meghyanai, primary: true },
      { label: "Download Research Poster", href: "/assets/base44/c3b410bc5_QAA-research-poster-48x36-print.pdf", pdf: true },
      { label: "Download Research Abstract", href: "/assets/base44/dfc544faf_QAA-ProjectPitch.pdf", pdf: true },
    ],
    researchLink: "/research/rare-event-ranking",
    featured: true,
  },
  {
    slug: "setmind",
    title: "SETMIND",
    tag: "Product | Hackathon",
    isWinner: true,
    award: "Hackathon winner, Hoobit Hacks 2026",
    year: "2026",
    description:
      "Hackathon-winning AI-powered set preparation assistant for DJs — real-time crowd analysis, AI-generated set architecture, and live transition planning.",
    bullets: [
      "Real-time crowd analysis through Crowd AI and AI-generated set architecture through Set Plan",
      "Live dual-deck interface with an AI Mixer that plans transitions using BPM, key, energy, and phrase timing",
      "AI Prompter that responds to natural requests like \"make it darker\" or \"build to peak\"",
      "Built full-stack with a Node.js backend and React frontend, powered by Crusoe Cloud's Nemotron model",
      "Hackathon winner at Hoobit Hacks 2026",
    ],
    image: "/assets/base44/setmind-1.jpg",
    gallery: [

      "/assets/base44/setmind-1.jpg",
      "/assets/base44/setmind-2.jpg",
      "/assets/base44/setmind-3.jpg",
      "/assets/base44/setmind-4.jpg",
      "/assets/base44/setmind-5.jpg",
      "/assets/base44/setmind-6.jpg",
    ],
    links: [
      { label: "Visit SETMIND", href: "https://setmind-l2sq.onrender.com", primary: true },
      { label: "Watch Demo", href: "https://youtu.be/v4fAETmxMKs", video: true },
      { label: "Source code", href: LINKS.setmindRepo },
    ],
    featured: true,
  },
  {
    slug: "crishirt",
    title: "CriShirt",
    tag: "Product | Hackathon",
    isWinner: true,
    award: "Hackathon winner, Summer Hackathon 2026",
    year: "2026",
    description:
      "Hackathon-winning AI-curated custom apparel studio — turns a prompt into personalized clothing designs previewed across garments.",
    bullets: [
      "AI design generation from a text prompt, with automatic background removal and cleanup for apparel-ready graphics",
      "Multi-garment preview across T-shirts, hoodies, sweatshirts, crop tops, and long-sleeve tees",
      "AI-powered style suggestions for garment color, print contrast, and design fit",
      "Full cart-ready commerce flow",
      "Hackathon winner at Summer Hackathon 2026",
    ],
    image: "/assets/base44/crishirt-1.jpg",
    gallery: [ "/assets/base44/crishirt-1.jpg"],
    links: [
      { label: "Visit CriShirt", href: "https://crishirtpc.vercel.app", primary: true },
      { label: "Watch Demo", href: "https://youtu.be/aKtH_DBFaYA", video: true },
    ],
    featured: true,
  },
  {
    slug: "arogi-foundation",
    title: "The Arogí Foundation",
    tag: "Nonprofit | Impact",
    year: "2023 – present",
    description:
      "Founded and scaled a nonprofit focused on structured access to opportunity, recognized by the Hon'ble President of India.",
    bullets: [
      `${BIRTHDAYS_CELEBRATED} birthdays celebrated for children in partner homes`,
      "Executed 150+ initiatives across education, capacity building, and community support",
      "Led and coordinated 60+ volunteers",
      "Raised $5,000+ through partnerships and structured fundraising",
      "Integrated career guidance and digital literacy into outreach programs",
      "Recognized by the Hon'ble President of India",
    ],
    image: "/assets/base44/75321dee1_Header.jpg",
    gallery: ["/assets/base44/75321dee1_Header.jpg", "/assets/base44/db78ec032_image.png", "/assets/base44/839ca5cb0_image.png"],
    links: [
      { label: "Visit Arogí Foundation", href: AROGI.url, primary: true },
      { label: "Watch the Arogí video", href: "https://youtu.be/pCtQrJdey8w", video: true },
    ],
    featured: true,
  },
  {
    slug: "aviationai",
    title: "AviationAI",
    tag: "AI | Aviation",
    year: "Dec 2025 – present",
    description:
      "A student-led initiative developing AI and IoT-driven solutions for airport operations, security optimization, and passenger flow intelligence.",
    bullets: [
      "Developing AI and IoT-driven solutions for airport operations",
      "Modeling optimization for security and passenger flow",
      "Applying machine learning to operational bottlenecks",
      "Structuring research-oriented engineering teams",
    ],
    image: "/assets/base44/f18327ab3_1775143393281.jpeg",
    gallery: [
      "/assets/base44/f18327ab3_1775143393281.jpeg",
      "/assets/base44/b0b992cdd_d41dadde-9a32-48a6-97d3-efeeac931b0a3a83aa94-0e53-4b10-a265-1a7eb04a578d1.jpg",
      "/assets/base44/e8828f2f2_1.png",
      "/assets/base44/a9f9c4025_2.png",
      "/assets/base44/83145c13e_3.png",
    ],
    links: [
      { label: "View on Discover PSU", href: LINKS.aviationDiscover, primary: true },
      { label: "Download AviationAI PDF", href: "/assets/base44/66abf0d1c_AviationAIPDF.pdf", pdf: true },
    ],
    featured: true,
  },
  {
    slug: "arogi-mun-26",
    title: "Arogí MUN'26",
    tag: "Diplomacy | Youth Leadership",
    year: "2025 event · 2026 edition",
    description:
      "A youth diplomacy platform built from the energy of Arogí MUN'25, where intense debate, logistical chaos, and a sleep-deprived team turned a Model UN into a real statement about young people leading with courage.",
    bullets: [
      "Built from 100+ venue calls, 100+ school outreach conversations, and a team operating through last-minute event challenges",
      "Created an accessible Model UN space where young delegates debated real issues with urgency, confidence, and imagination",
      "Led a volunteer team managing awards, placards, chits, rooms, extensions, and live conference operations under pressure",
      "Turned diplomacy into something students could feel, practice, and own beyond a classroom simulation",
      "Carrying the momentum forward into Arogí MUN'26 with the same mission: youth voice, leadership, and impact",
    ],
    image: "/assets/projects/arogi-mun-linkedin-1.jpg",
    gallery: [
      "/assets/projects/arogi-mun-linkedin-1.jpg",
      "/assets/projects/arogi-mun-linkedin-4.jpg",
      "/assets/projects/arogi-mun-linkedin-8.jpg",
      "/assets/projects/arogi-mun-linkedin-7.jpg",
    ],
    links: [
      {
        label: "Read LinkedIn Post",
        href: "https://www.linkedin.com/posts/bhargav-malluvajhula_arogaedmun25-wemadeit-gratitude-activity-7346055938178498560-bK-W",
        primary: true,
      },
    ],
    featured: true,
  },
];

export const getProject = (slug) => PROJECTS.find((p) => p.slug === slug);

export const VIDEOS = [
  { title: "The Arogí Foundation", youtubeId: "pCtQrJdey8w", description: "Overview of The Arogí Foundation and its impact on community and opportunity access." },
  { title: "Dare to Disrupt Challenge", youtubeId: "J3lEXCghZIk", description: "Presentation at the Dare to Disrupt Challenge showcasing innovation and entrepreneurial thinking." },
  { title: "SETMIND Demo", youtubeId: "v4fAETmxMKs", description: "Hackathon-winning demo of SETMIND, the AI-powered set preparation assistant for DJs." },
  { title: "CriShirt Demo", youtubeId: "aKtH_DBFaYA", description: "Hackathon-winning demo of CriShirt, the AI-curated custom apparel studio." },
];

export const PUBLICATIONS = [
  {
    title: "Bhargav Malluvajhula, Founder of The Arogí Foundation",
    source: "Great Companies",
    description: "Founder profile featuring the mission, growth, and impact of The Arogí Foundation.",
    link: "https://www.greatcompanies.in/post/bhargav-malluvajhula-founder-of-the-arog%C3%AD-foundation",
  },
  {
    title: "Celebrating & Empowering Orphans, Aligning with SDGs",
    source: "LinkedIn Pulse",
    description: "Article on using birthday celebrations, mentorship, and SDG-aligned programs to support orphaned children.",
    link: "https://www.linkedin.com/pulse/celebrating-empowering-orphans-aligning-sdgs-bhargav-malluvajhula-p0cnc/?trackingId=sWJP9S1M4RIWmD6%2BYqHBrw%3D%3D",
  },
];
