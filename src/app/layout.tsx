export const metadata: Metadata = {
  verification: {
    google: "D7IHP7jxjXQJG330wPvS-4EUz0rnvmUQqE7_xk8vMGI",
  },
};
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Bricolage_Grotesque, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const briscolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-briscolage", display: "swap" });

const SITE = "https://analyzer.lightspeedtechng.com";
const TITLE = "Free Website SEO Analyzer & Audit Tool | Lightspeed Technologies";
const DESCRIPTION = "Analyze your website's SEO, performance, security and technical health with Lightspeed Analyzer. Get actionable insights to improve visibility, speed and conversions.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),

  title: {
    default: TITLE,
    template: "%s | Lightspeed Analyzer",
  },

  description: DESCRIPTION,

  applicationName: "Lightspeed Analyzer",

  keywords: [
    "website SEO analyzer",
    "website SEO checker",
    "website audit tool",
    "SEO audit tool",
    "website performance checker",
    "technical SEO audit",
    "website health checker",
    "SEO checker Nigeria",
    "Lightspeed Technologies",
  ],

  authors: [
    {
      name: "Lightspeed Technologies",
    },
  ],

  creator: "Lightspeed Technologies",

  publisher: "Lightspeed Technologies",

  alternates: {
    canonical: `${SITE}/`,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  verification: {
    google: "D7IHP7jxjXQJG330wPvS-4EUz0rnvmUQqE7_xk8vMGI",
  },

  category: "technology",

  openGraph: {
    type: "website",
    url: `${SITE}/`,
    siteName: "Lightspeed Technologies",
    title: "Lightspeed Analyzer | Free Website SEO & Health Check",
    description:
      "Discover SEO, performance, security and technical issues affecting your website. Analyze your site and get actionable recommendations with Lightspeed Analyzer.",
    locale: "en_NG",
  },

  twitter: {
    card: "summary_large_image",
    title: "Lightspeed Analyzer | Free Website SEO & Health Check",
    description:
      "Discover SEO, performance, security and technical issues affecting your website with actionable recommendations.",
    creator: "@lightspeedtech",
  },

  icons: {
    icon: "/images/lightspeed-analyzer-hero.jpg",
  },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#0B1A3A", colorScheme: "light" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" className={`${playfair.variable} ${briscolage.variable}`}><body className="font-sans bg-cream-50 text-navy-900 antialiased">{children}</body></html>;
}
