import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import { FEATURED_PROJECTS } from "@/lib/aeo-data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const clashDisplay = localFont({
  src: [
    { path: "../public/fonts/ClashDisplay-Medium.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/ClashDisplay-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../public/fonts/ClashDisplay-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-clash",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://allan-kj.github.io"),
  applicationName: "Allan K J",
  title: "Allan K J — Cybersecurity Student & Developer",
  description:
    "Portfolio of Allan K J (Allan K.J), a B.Tech CSE (Cybersecurity) student in Computer Science and Engineering at Karunya Institute of Technology and Sciences (Karunya University). Projects, internships, and certifications.",
  keywords: [
    "Allan K J",
    "Allan K.J",
    "Allan K. J",
    "Allan KJ",
    "ALLAN-KJ",
    "B.Tech CSE (Cybersecurity)",
    "Computer Science and Engineering",
    "Karunya Institute of Technology and Sciences",
    "Karunya University",
    "Cybersecurity Student",
    "IPsec Sentinel",
  ],
  alternates: {
    canonical: "https://allan-kj.github.io/",
  },
  authors: [{ name: "Allan K J", url: "https://allan-kj.github.io/" }],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Allan K J — Cybersecurity Student & Developer",
    description:
      "Portfolio of Allan K J (Allan K.J), a B.Tech CSE (Cybersecurity) student in Computer Science and Engineering at Karunya Institute of Technology and Sciences (Karunya University). Projects, internships, and certifications.",
    url: "https://allan-kj.github.io/",
    siteName: "Allan K J",
    type: "website",
    images: [
      {
        url: "https://allan-kj.github.io/og-image.png",
        width: 1200,
        height: 630,
        alt: "Allan K J — Cybersecurity Student & Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Allan K J — Cybersecurity Student & Developer",
    description:
      "Portfolio of Allan K J (Allan K.J), a B.Tech CSE (Cybersecurity) student in Computer Science and Engineering at Karunya Institute of Technology and Sciences (Karunya University). Projects, internships, and certifications.",
    images: ["https://allan-kj.github.io/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google86647f30133a7bb7",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

const PERSON_ID = "https://allan-kj.github.io/#allan-kj";

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://allan-kj.github.io/#website",
  name: "Allan K J",
  alternateName: ["Allan K.J", "Allan K. J", "Allan KJ", "Allan K J Portfolio"],
  url: "https://allan-kj.github.io/",
  publisher: {
    "@id": PERSON_ID,
  },
  author: {
    "@id": PERSON_ID,
  },
};

const now = new Date();
const kolkataDate = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
const pad = (n: number) => String(n).padStart(2, "0");
const buildDateModified = `${kolkataDate.getUTCFullYear()}-${pad(kolkataDate.getUTCMonth() + 1)}-${pad(kolkataDate.getUTCDate())}T${pad(kolkataDate.getUTCHours())}:${pad(kolkataDate.getUTCMinutes())}:${pad(kolkataDate.getUTCSeconds())}+05:30`;

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://allan-kj.github.io/#profilepage",
  url: "https://allan-kj.github.io/",
  dateModified: buildDateModified,
  mainEntity: {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Allan K J",
    alternateName: ["Allan K.J", "Allan K. J", "Allan KJ", "ALLAN-KJ"],
    url: "https://allan-kj.github.io/",
    image: "https://allan-kj.github.io/og-image.png",
    email: "mailto:allan22kj@gmail.com",
    jobTitle: "Cybersecurity Student & Developer",
    description:
      "Second-year B.Tech CSE (Cybersecurity) student at Karunya Institute of Technology and Sciences. Builds full-stack web apps and interactive 3D websites, with hands-on exposure to enterprise IT security and networking.",
    disambiguatingDescription:
      "Allan K J (Allan K.J) is a B.Tech Computer Science and Engineering (CSE — Cybersecurity) undergraduate student at Karunya Institute of Technology and Sciences (Karunya University), Coimbatore, India; full-stack, AI, and 3D web developer and former IT Security & Networking Intern at ZF Group.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Karunya Institute of Technology and Sciences",
      alternateName: ["Karunya University", "Karunya", "KITS Coimbatore"],
      url: "https://karunya.edu/",
      sameAs: "https://karunya.edu/",
    },
    worksFor: {
      "@type": "Organization",
      name: "ZF Group (ZF Friedrichshafen AG)",
      sameAs: "https://www.zf.com/",
    },
    knowsAbout: [
      "Computer Science and Engineering (CSE)",
      "B.Tech CSE (Cybersecurity)",
      "Cybersecurity",
      "Network Security",
      "IPsec VPN Architecture",
      "Post-Quantum Cryptography",
      "Full-Stack Web Development",
      "Python",
      "TypeScript",
      "JavaScript",
      "C",
      "Java",
      "HTML5 & CSS3",
      "Next.js",
      "React",
      "Three.js",
      "Tailwind CSS",
      "GSAP",
      "Lenis",
      "Node.js",
      "Linux System Administration",
      "Docker",
      "Git",
      "Groq API",
      "IoT",
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "Google Cloud Certified — Generative AI Leader",
        credentialCategory: "Professional Certification",
        recognizedBy: {
          "@type": "Organization",
          name: "Google Cloud",
        },
        url: "https://www.credly.com/badges/009c9741-6425-4edd-bc9d-fefff7034aba",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Red Hat System Administration I (RH124 - RHA) - Ver. 10",
        credentialCategory: "Certificate of Attendance",
        recognizedBy: {
          "@type": "Organization",
          name: "Red Hat",
        },
        url: "https://www.credly.com/badges/d96a0650-ceea-430e-85cd-f56ea4f194a0",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Oracle Java Foundations (1Z0-811)",
        credentialCategory: "Professional Credential",
        recognizedBy: {
          "@type": "Organization",
          name: "Oracle",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Artificial Intelligence Fundamentals",
        credentialCategory: "Professional Credential",
        recognizedBy: {
          "@type": "Organization",
          name: "IBM SkillsBuild",
        },
        url: "https://www.credly.com/badges/49bc6703-d622-46a9-a8c5-1a1a95fdd993",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Introduction to IoT",
        credentialCategory: "Student Credential",
        recognizedBy: {
          "@type": "Organization",
          name: "Cisco Networking Academy",
        },
        url: "https://www.credly.com/badges/c578ec7f-8ccc-45cf-b892-d6c733369bde",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Privacy and Security in Online Social Media",
        credentialCategory: "NPTEL Elite Certification",
        recognizedBy: {
          "@type": "Organization",
          name: "NPTEL (IIIT Hyderabad / IIT Madras)",
        },
        url: "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL26CS141S1084806030",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "EC-Council Cybersecurity Workshop",
        credentialCategory: "Certificate of Participation",
        recognizedBy: {
          "@type": "Organization",
          name: "EC-Council",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "AIORI-3 Workshop on Internet Measurements",
        credentialCategory: "Certificate of Participation",
        recognizedBy: {
          "@type": "Organization",
          name: "MeitY / NIXI & APNIC Foundation",
        },
      },
    ],
    sameAs: [
      "https://github.com/ALLAN-KJ",
      "https://linkedin.com/in/allan-k-j-21389838a",
      "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL26CS141S1084806030",
      "https://www.credly.com/badges/009c9741-6425-4edd-bc9d-fefff7034aba",
      "https://www.credly.com/badges/d96a0650-ceea-430e-85cd-f56ea4f194a0",
      "https://www.credly.com/badges/49bc6703-d622-46a9-a8c5-1a1a95fdd993",
      "https://www.credly.com/badges/c578ec7f-8ccc-45cf-b892-d6c733369bde",
    ],
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://allan-kj.github.io/",
    },
  },
};

const projectsItemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": "https://allan-kj.github.io/#projects",
  name: "Featured Projects",
  itemListElement: FEATURED_PROJECTS.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "CreativeWork",
      name: project.category.includes("IPsec Sentinel")
        ? `IPsec Sentinel (${project.title})`
        : project.title,
      description: project.description,
      url: project.link ?? project.github ?? "https://allan-kj.github.io/",
      author: {
        "@id": PERSON_ID,
      },
    },
  })),
};

const serializeJsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${clashDisplay.variable} h-full antialiased font-sans`}
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link href="https://api.fontshare.com/v2/css?f[]=clash-display@200,300,400,500,600,700&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(profilePageJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(projectsItemListJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans overflow-x-hidden">
        <CustomCursor />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
