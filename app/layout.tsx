import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import { CONTACTS, SITE_URL } from "./data";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Anton Kravchenko — Software Engineer (Poznań) | Creator of Booknext",
    template: "%s | Anton Kravchenko",
  },
  description:
    "Anton Kravchenko (Антон Кравченко) is a Software Engineer and Computer Science student at Adam Mickiewicz University in Poznań, Poland. Creator of Booknext on the Apple App Store, AMPPZ 2025 #1 UAM / Top 2 Poznań, and NASA Space Apps 5th Place.",
  keywords: [
    "Anton Kravchenko",
    "Антон Кравченко",
    "Software Engineer Poznań",
    "Full-Stack Software Engineer Poznań",
    "Anton Kravchenko Software Engineer",
    "Антон Кравченко инженер",
    "Anton Kravchenko Poznań",
    "Anton Kravchenko Adam Mickiewicz University",
    "Anton Kravchenko Computer Science",
    "Booknext",
    "Booknext Apple App Store",
    "booknext.anton-kravchenko.com",
    "AMPPZ 2025 UAM",
    "NASA Space Apps NASA-ACEs",
    "kravchenko-anton",
  ],
  authors: [{ name: CONTACTS.name, url: SITE_URL }],
  creator: CONTACTS.name,
  publisher: CONTACTS.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: "Anton Kravchenko",
    firstName: "Anton",
    lastName: "Kravchenko",
    username: "kravchenko-anton",
    title: "Anton Kravchenko — Software Engineer | Creator of Booknext",
    description:
      "Software Engineer & Computer Science student at Adam Mickiewicz University (Poznań). Creator of Booknext (Apple App Store), AMPPZ 2025 #1 UAM / Top 2 Poznań, NASA Space Apps 5th Place.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Anton Kravchenko — Software Engineer, Computer Science at Adam Mickiewicz University, Creator of Booknext",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anton Kravchenko — Software Engineer | Creator of Booknext",
    description:
      "Software Engineer & Computer Science student at Adam Mickiewicz University. Creator of Booknext (App Store), AMPPZ 2025 #1 UAM, NASA Space Apps 5th Place.",
    images: ["/og-image.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: CONTACTS.name,
      alternateName: CONTACTS.alternateName,
      givenName: "Anton",
      familyName: "Kravchenko",
      jobTitle: "Software Engineer",
      description:
        "Software Engineer and Computer Science undergraduate at Adam Mickiewicz University in Poznań, Poland. Solo creator of Booknext (published on the Apple App Store), AMPPZ 2025 #1 UAM / Top 2 Poznań competitive programmer, and NASA Space Apps Challenge 5th Place finisher.",
      url: SITE_URL,
      image: `${SITE_URL}/avatar.jpg`,
      email: CONTACTS.emailHref,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Poznań",
        addressCountry: "PL",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Adam Mickiewicz University, Poznań",
        url: CONTACTS.universityUrl,
      },
      knowsLanguage: ["English", "Polish", "Russian", "Ukrainian"],
      knowsAbout: [
        "Software Engineering",
        "Computer Science",
        "Mobile Application Development",
        "Backend Systems & APIs",
        "Web Applications",
        "Applied AI & Machine Learning",
        "Competitive Programming",
        "Cloud & Distributed Infrastructure",
      ],
      award: [
        "AMPPZ 2025 Polish Collegiate Programming Contest — #1 team at Adam Mickiewicz University (UAM), Top 2 in Poznań, 40th in Poland (4 problems solved, 01:37:53)",
        "NASA Space Apps Challenge 2026 — 5th Place (NASA-ACEs wildfire spread simulator with CERN & TU Delft teammates)",
        "Google Student AI Hackathon 2026 (Warsaw) — ShowMeTheWay",
        "HackYeah 2026 — 7.2/10 Jury Score (HelpME offline Bluetooth rescue app)",
      ],
      sameAs: [
        SITE_URL,
        CONTACTS.githubUrl,
        CONTACTS.linkedinUrl,
        CONTACTS.telegramUrl,
        CONTACTS.booknextSiteUrl,
        CONTACTS.booknextAppStoreUrl,
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Anton Kravchenko — Software Engineer",
      description:
        "Official portfolio, verified engineering achievements, and contact hub of Anton Kravchenko.",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: "Anton Kravchenko — Software Engineer",
      mainEntity: { "@id": `${SITE_URL}/#person` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${CONTACTS.booknextSiteUrl}#app`,
      name: "Booknext: Book Reader & More",
      alternateName: "Booknext",
      applicationCategory: "BookApplication",
      operatingSystem: "iOS",
      url: CONTACTS.booknextSiteUrl,
      downloadUrl: CONTACTS.booknextAppStoreUrl,
      installUrl: CONTACTS.booknextAppStoreUrl,
      codeRepository: CONTACTS.booknextRepoUrl,
      description:
        "Free, offline-first mobile epub reading app on the Apple App Store with Standard Ebooks classics, personal .epub import, 8 themes, 5 fonts, and Focus Mode with daily streaks.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      author: { "@id": `${SITE_URL}/#person` },
      creator: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
