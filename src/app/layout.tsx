import type { Metadata, Viewport } from "next";
import { Playfair_Display, Manrope, Caveat, JetBrains_Mono } from "next/font/google";
import { SITE_CONFIG } from "@/lib/data";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F8F0ED",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Neelabh Shukla | Full Stack Developer & AI Engineer",
    template: "%s | Neelabh Shukla",
  },
  description:
    "Explore Neelabh Shukla's portfolio — Full Stack Developer and AI Engineer building modern web applications and AI-powered products.",
  keywords: [
    "Neelabh Shukla",
    "Full-Stack Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "AI Solutions",
    "GSSoC 26",
    "browser-use",
    "Portfolio",
  ],
  authors: [{ name: "Neelabh Shukla", url: SITE_CONFIG.githubUrl }],
  creator: "Neelabh Shukla",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    title: "Neelabh Shukla — Full Stack Developer & AI Engineer",
    description:
      "Explore my work, projects and technical experience in full-stack development and AI engineering.",
    siteName: "Neelabh Shukla Portfolio",
    images: [
      {
        url: "/og-image.jpg?v=2",
        secureUrl: "https://18.neelx.workers.dev/og-image.jpg?v=2",
        width: 1200,
        height: 630,
        alt: "Neelabh Shukla — Full Stack Developer & AI Engineer",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Neelabh Shukla — Full Stack Developer & AI Engineer",
    description:
      "Full Stack Developer and AI Engineer building modern web applications and AI-powered products.",
    images: ["/og-image.jpg?v=2"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: SITE_CONFIG.siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    jobTitle: SITE_CONFIG.role,
    description: SITE_CONFIG.description,
    email: `mailto:${SITE_CONFIG.email}`,
    url: SITE_CONFIG.siteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lucknow",
      addressRegion: "UP",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Shri Ramswaroop Memorial University",
    },
    sameAs: [
      SITE_CONFIG.githubUrl,
      SITE_CONFIG.linkedinUrl,
      SITE_CONFIG.leetcodeUrl,
      SITE_CONFIG.instagramUrl,
      SITE_CONFIG.twitterUrl,
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${manrope.variable} ${caveat.variable} ${jetbrains.variable}`}
    >
      <body className="bg-background text-foreground font-sans antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem("theme")==="dark"){document.documentElement.classList.add("dark")}}catch(e){}})();`,
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-foreground focus:text-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
