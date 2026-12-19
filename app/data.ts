export const SITE_URL = "https://anton-kravchenko.com";

export const CONTACTS = {
  name: "Anton Kravchenko",
  alternateName: "Антон Кравченко",
  role: "Software Engineer",
  education: "Computer Science · Adam Mickiewicz University, Poznań",
  universityUrl: "https://amu.edu.pl/en",
  location: "Poznań, Poland",
  workModes: "Hybrid (Poznań, Warsaw, Wrocław) · Remote",
  languages: "English C1 · Polish C1 · Russian & Ukrainian",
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
  image: string;
  alt: string;
}

export const BOOKNEXT_SCREENS: BooknextScreen[] = [
  {
    id: "catalog",
    label: "Catalog",
    image: "/projects/booknext-appstore-1.png",
    alt: "Booknext Apple App Store screenshot — A world of reading right at your fingertips",
  },
  {
    id: "focus",
    label: "Focus",
    image: "/projects/booknext-appstore-2.png",
    alt: "Booknext Apple App Store screenshot — Only focused minutes count",
  },
  {
    id: "customize",
    label: "Themes",
    image: "/projects/booknext-appstore-3.png",
    alt: "Booknext Apple App Store screenshot — Customize the page like your favorite IDE",
  },
  {
    id: "stats",
    label: "Stats",
    image: "/projects/booknext-appstore-4.png",
    alt: "Booknext Apple App Store screenshot — Full reading stats in one place",
  },
];

export const BOOKNEXT_METRICS = [
  { value: "150+", label: "Active readers" },
  { value: "5% → 19%", label: "Weekly retention" },
  { value: "100%", label: "Offline .epub" },
] as const;

export interface Highlight {
  id: string;
  event: string;
  badge: string;
  headline: string;
  summary: string;
  links: { label: string; href: string }[];
  image: string;
  imageAlt: string;
  imageClassName?: string;
}

export const HIGHLIGHTS: Highlight[] = [
  {
    id: "nasa-space-apps",
    event: "NASA Space Apps 2026",
    badge: "5th Place · CERN & TU Delft",
    headline: "NASA-ACEs: Wildfire & power-line risk simulator",
    summary:
      "AI wildfire simulator using NASA NISAR radar and LightGBM (64/80 large fires caught in top 14.5% risk tier). Led the ArcGIS frontend and pitched live to 100+ judges.",
    links: [
      {
        label: "Live Demo",
        href: "https://frontend-production-873d5e10.up.railway.app/",
      },
      {
        label: "API Docs",
        href: "https://backend-production-27695356.up.railway.app/docs",
      },
      {
        label: "GitHub",
        href: "https://github.com/NASA-ACEs/public-submission",
      },
    ],
    image: "/projects/nasa-wildfire.jpg",
    imageAlt:
      "NASA-ACEs 3D wildfire growth simulation over California transmission lines",
    imageClassName: "object-cover object-center",
  },
  {
    id: "amppz-2025",
    event: "AMPPZ 2025",
    badge: "#1 UAM · Top 2 Poznań",
    headline: "40th in Poland — team UAM: 0x5F3759DF",
    summary:
      "Polish Collegiate Programming Contest: 4 problems solved in 01:37:53 with zero penalties on accepted solutions.",
    links: [
      { label: "Ranking", href: CONTACTS.amppzRankingUrl },
      { label: "AMPPZ Post", href: CONTACTS.amppzPostUrl },
    ],
    image: "/projects/amppz-2025.jpg",
    imageAlt:
      "Anton Kravchenko and team UAM: 0x5F3759DF at AMPPZ 2025 Polish Collegiate Programming Contest",
    imageClassName: "object-cover object-top",
  },
  {
    id: "hackyeah-2026",
    event: "HackYeah 2026",
    badge: "7.2 / 10 · Visa & Cloudfide",
    headline: "HelpME: Offline Bluetooth rescue locator",
    summary:
      "Built with engineers from Visa and Cloudfide to locate people without cellular signal via Bluetooth scanning and an alert backend.",
    links: [
      {
        label: "LinkedIn Post",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7513007931051859968/",
      },
    ],
    image: "/projects/helpme-radar.jpg",
    imageAlt:
      "HelpME offline Bluetooth emergency rescue locator triangulation signal radar",
    imageClassName: "object-cover object-center",
  },
];
