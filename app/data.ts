export const SITE_URL = "https://anton-kravchenko.com";

export const CONTACTS = {
  name: "Anton Kravchenko",
  alternateName: "Антон Кравченко",
  role: "Software Engineer",
  education: "BSc in Computer Science · Adam Mickiewicz University, Poznań",
  universityUrl: "https://amu.edu.pl/en",
  location: "Poznań, Poland",
  workModes: "100% Remote or Hybrid (Poznań · Wrocław · Warsaw)",
  languages: "English (C1) · Polish (C1) · Russian / Ukrainian (Native)",
  email: "antkra3@st.amu.edu.pl",
  emailHref: "mailto:antkra3@st.amu.edu.pl",
  linkedinUrl: "https://www.linkedin.com/in/anton-kravchenko-/",
  githubUrl: "https://github.com/kravchenko-anton",
  telegramUrl: "https://t.me/AntonKravchenko10",
  telegramHandle: "@AntonKravchenko10",
  booknextSiteUrl: "https://booknext.anton-kravchenko.com/",
  booknextAppStoreUrl:
    "https://apps.apple.com/us/app/booknext-book-reader-more/id6837672126",
  booknextRepoUrl: "https://github.com/kravchenko-anton/booknex-2",
  amppzRankingUrl: "https://ranking.amppz.edu.pl/amppz2025/",
  amppzPostUrl:
    "https://www.facebook.com/amppz.contest/posts/w%C5%9Br%C3%B3d-uczestnik%C3%B3w-amppz-2025-nie-zabrak%C5%82o-reprezentacji-uam-zesp%C3%B3%C5%82-uam-0x5f3759d/1296574729323327/",
} as const;

export interface BooknextScreen {
  id: string;
  label: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export const BOOKNEXT_SCREENS: BooknextScreen[] = [
  {
    id: "catalog",
    label: "Catalog",
    title: "A world of reading right at your fingertips.",
    caption:
      "Curated public-domain classics from Standard Ebooks, weekly picks, genres, and personal .epub library.",
    image: "/projects/booknext-appstore-1.png",
    alt: "Booknext Apple App Store screenshot — A world of reading right at your fingertips showing curated classics catalog",
  },
  {
    id: "focus",
    label: "Focus Mode",
    title: "Only focused minutes count.",
    caption:
      "Built-in Focus Mode tracks active reading sessions with pacing controls and distraction-free offline epub rendering.",
    image: "/projects/booknext-appstore-2.png",
    alt: "Booknext Apple App Store screenshot — Only focused minutes count showing Focus Mode reader controls",
  },
  {
    id: "customize",
    label: "Themes & Fonts",
    title: "Customize the page like your favorite IDE.",
    caption:
      "8 reading themes (Nord, Gruvbox, Dracula's Castle & more), 5 curated fonts, font sizing, and text layout controls.",
    image: "/projects/booknext-appstore-3.png",
    alt: "Booknext Apple App Store screenshot — Customize the page like your favorite IDE showing Gruvbox theme and Poppins, PT Serif, Roboto fonts",
  },
  {
    id: "stats",
    label: "Reading Stats",
    title: "Full reading stats in one place.",
    caption:
      "Daily focus minute goals, weekly streak rings, and all-time focus percentage to build a lasting reading habit.",
    image: "/projects/booknext-appstore-4.png",
    alt: "Booknext Apple App Store screenshot — Full reading stats in one place showing daily goal ring and streak tracking",
  },
];

export const BOOKNEXT_METRICS = [
  { value: "App Store", label: "Live iOS release" },
  { value: "150+", label: "Active readers" },
  { value: "5% → 19%", label: "Weekly retention" },
  { value: "100%", label: "Offline epub mode" },
] as const;

export interface Achievement {
  id: string;
  event: string;
  badge: string;
  headline: string;
  summary: string;
  proofDetails: string[];
  proofLinks: { label: string; href: string }[];
  image?: string;
  imageAlt?: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "amppz-2025",
    event: "AMPPZ 2025 · Polish Collegiate Programming Contest (ICPC Finals)",
    badge: "#1 UAM · Top 2 Poznań · Top 9 University",
    headline: "Leading Adam Mickiewicz University at Poland's national ICPC finals",
    summary:
      "Competed on team UAM: 0x5F3759DF during my first semester of Computer Science against Poland's strongest algorithmic teams.",
    proofDetails: [
      "#1 team from Adam Mickiewicz University (UAM) and Top 2 in Poznań (ahead of Poznań Tech PUT 2 & PUT 3).",
      "Top 9 Polish university nationwide — finishing ahead of Wrocław Tech, Gdańsk Tech, Łódź Tech, and Military University of Technology.",
      "Fastest 4-problem finish in Poland (01:37:53 penalty) with zero wrong-answer penalties on all 4 accepted solutions — all solved first-try within the first hour (#40 out of 70+ Polish university teams).",
    ],
    proofLinks: [
      { label: "Official AMPPZ 2025 Ranking", href: CONTACTS.amppzRankingUrl },
      { label: "Official AMPPZ Team Feature", href: CONTACTS.amppzPostUrl },
    ],
  },
  {
    id: "nasa-space-apps",
    event: "NASA Space Apps Challenge 2026",
    badge: "5th Place · with CERN & TU Delft",
    headline: "NASA-ACEs: Geospatial AI wildfire spread & grid shutoff simulator",
    summary:
      "Built with engineers and researchers from CERN and TU Delft to predict which California transmission lines utilities should switch off to prevent catastrophic wildfires without unnecessary blackouts.",
    proofDetails: [
      "Combined NASA NISAR L-band SAR radar fuel state with LightGBM models and 3D/2D ArcGIS visualization.",
      "Across 13,296 unseen 2025–2026 ignitions, the top 14.5% predicted risk tier captured 64 of 80 large fires (vs. 26 for the standard fire-weather index).",
      "Led frontend architecture and delivered the live finals demo & technical Q&A on stage in front of 100+ engineers and judges.",
    ],
    proofLinks: [
      {
        label: "GitHub Repository & Benchmarks",
        href: "https://github.com/NASA-ACEs/public-submission",
      },
    ],
    image: "/projects/nasa-wildfire.jpg",
    imageAlt:
      "NASA-ACEs 3D wildfire growth simulation over California transmission lines using NASA NISAR L-band radar",
  },
  {
    id: "google-ai-hackathon",
    event: "Google Student AI Hackathon 2026 · Warsaw",
    badge: "Google Warsaw · with Minerva & IBM",
    headline: "ShowMeTheWay: Resumable AI roadmap engine with grounded search",
    summary:
      "Built with teammates from Minerva and IBM: turns ambitious long-term goals into live, citation-backed interactive roadmaps that dynamically replan around what you already know.",
    proofDetails: [
      "Architected the core LangGraph + Google Gemini API workflow separating grounded web research from strict DAG structuring.",
      "Checkpointed graph interruptions to SQLite so multi-step clarifications and replans resume cleanly without re-running web research.",
      "Created and delivered the final live pitch before a jury of Google engineers.",
    ],
    proofLinks: [
      {
        label: "GitHub Repository",
        href: "https://github.com/JMadejczyk/ShowMeTheWay",
      },
      {
        label: "LinkedIn Proof Post",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7505919884782993411/",
      },
    ],
  },
  {
    id: "hackyeah-2026",
    event: "HackYeah 2026",
    badge: "7.2 / 10 Score · with Visa & Cloudfide",
    headline: "HelpME: Offline Bluetooth emergency rescue locator",
    summary:
      "Built with engineers from Visa and Cloudfide to help rescue teams locate people in critical emergencies even with zero mobile cellular coverage.",
    proofDetails: [
      "Led the Android mobile client scanning Bluetooth signals from nearby devices to pinpoint victims offline.",
      "Built a lightweight backend alert service notifying rescue responders about high-priority incident zones.",
    ],
    proofLinks: [
      {
        label: "LinkedIn Proof Post",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7513007931051859968/",
      },
    ],
  },
];

export type ProjectCategory = "all" | "products" | "hackathons" | "opensource";

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  category: Exclude<ProjectCategory, "all">;
  badge: string;
  description: string;
  highlights: string[];
  links: { label: string; href: string; primary?: boolean }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "booknext",
    name: "Booknext",
    tagline: "Offline-first EPUB reader & Focus Mode platform",
    category: "products",
    badge: "Published on App Store",
    description:
      "Full-stack consumer reading product built solo across iOS/Android mobile, NestJS + PostgreSQL API, EPUB ingestion pipeline, and Next.js web.",
    highlights: [
      "150+ active readers · 5% → 19% weekly retention",
      "Expo / React Native · NestJS · Prisma · PostgreSQL · Next.js · Docker · AWS S3",
    ],
    links: [
      { label: "App Store", href: CONTACTS.booknextAppStoreUrl, primary: true },
      { label: "Website", href: CONTACTS.booknextSiteUrl },
      { label: "GitHub", href: CONTACTS.booknextRepoUrl },
    ],
  },
  {
    id: "nasa-aces",
    name: "NASA-ACEs",
    tagline: "AI wildfire spread & power-line risk simulator",
    category: "hackathons",
    badge: "5th Place · NASA Space Apps",
    description:
      "3D/2D geospatial wildfire risk intelligence built with CERN & TU Delft teammates over NASA NISAR L-band SAR radar and LightGBM.",
    highlights: [
      "64 of 80 large fires captured in top 14.5% risk tier",
      "Built frontend interface & pitched live to 100+ judges",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/NASA-ACEs/public-submission",
        primary: true,
      },
    ],
  },
  {
    id: "showmetheway",
    name: "ShowMeTheWay",
    tagline: "Live web-grounded AI roadmap generator",
    category: "hackathons",
    badge: "Google AI Hackathon Warsaw",
    description:
      "Resumable LangGraph state machine using Google Gemini API to research any discipline live and dynamically mutate DAG roadmaps.",
    highlights: [
      "Built with Minerva & IBM teammates",
      "Pitched live to a jury of Google engineers",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/JMadejczyk/ShowMeTheWay",
        primary: true,
      },
      {
        label: "LinkedIn Proof",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7505919884782993411/",
      },
    ],
  },
  {
    id: "squircle",
    name: "react-native-squircle-shape",
    tagline: "Native Figma-style squircle View for React Native Fabric",
    category: "opensource",
    badge: "Published on npm",
    description:
      "Drop-in replacement for React Native View rendering true continuous-corner squircles natively on iOS and Android (New Architecture) with zero SVG overhead.",
    highlights: [
      "Native iOS & Android Fabric rendering",
      "Supports standard borders, shadows & overflow",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/kravchenko-anton/react-native-squircle-shape",
        primary: true,
      },
      {
        label: "npm Package",
        href: "https://www.npmjs.com/package/react-native-squircle-shape",
      },
    ],
  },
  {
    id: "floret",
    name: "Floret",
    tagline: "YouTube transcript & script analysis API + Remote MCP server",
    category: "opensource",
    badge: "MCP + Creator AI API",
    description:
      "Extracts timed YouTube scripts, breaks down hooks and storytelling moves with AI, and exposes Streamable HTTP MCP tools for Claude and AI agents.",
    highlights: [
      "REST API + Streamable HTTP MCP endpoint at /mcp",
      "Per-video caching & structured storytelling analysis",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/kravchenko-anton/floret",
        primary: true,
      },
    ],
  },
  {
    id: "youtube-toolbox",
    name: "YouTube Toolbox",
    tagline: "Creator studio & live homepage feed simulator",
    category: "products",
    badge: "Live on Cloudflare Workers",
    description:
      "Assemble thumbnails, titles, talking points, and scripts with spoken-duration estimates, then preview how the draft sits inside a realistic YouTube feed.",
    highlights: [
      "Cross-device sync via Cloudflare D1 + KV",
      "Local-first cache with Dexie & TipTap script editor",
    ],
    links: [
      {
        label: "Live Demo",
        href: "https://youtube-toolbox.antonkzavcenco300.workers.dev",
        primary: true,
      },
      {
        label: "GitHub",
        href: "https://github.com/kravchenko-anton/youtube-toolbox",
      },
    ],
  },
  {
    id: "loopy",
    name: "Loopy",
    tagline: "Run tiny experiments. Predict. Learn what works.",
    category: "products",
    badge: "Web Product",
    description:
      "A calm goal-tracking tool built around small, time-boxed bets with explicit pre-run predictions and visual outcome charts.",
    highlights: [
      "Goal → Experiment → Predict → Learn feedback loop",
      "Email & Google auth + Cloudflare Pages deployment",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/kravchenko-anton/loopy",
        primary: true,
      },
    ],
  },
  {
    id: "bubble",
    name: "Bubble",
    tagline: "AI English pronunciation scoring & feedback app",
    category: "products",
    badge: "Mobile + 10B Speech ML",
    description:
      "End-to-end mobile pronunciation trainer pairing a 10B-parameter speech-scoring microservice and GraphQL backend with expressive Reanimated UI.",
    highlights: [
      "Shipped to ~20 real beta learners",
      "Microservice speech scoring + fluid animated feedback",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/kravchenko-anton/bubble",
        primary: true,
      },
    ],
  },
  {
    id: "helpme",
    name: "HelpME",
    tagline: "Offline Bluetooth emergency rescue locator",
    category: "hackathons",
    badge: "7.2 / 10 · HackYeah 2026",
    description:
      "Emergency response mobile app built with Visa and Cloudfide engineers that detects nearby Bluetooth beacons when cellular networks fail.",
    highlights: [
      "Works without mobile network coverage",
      "Mobile rescue scanner + emergency alert backend",
    ],
    links: [
      {
        label: "LinkedIn Proof",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7513007931051859968/",
        primary: true,
      },
    ],
  },
];
