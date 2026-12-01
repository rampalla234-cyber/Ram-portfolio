import type { Metadata } from "next";
import { Instrument_Serif, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { ThemeProvider } from "@/components/ThemeContext";
import ThemeBuilderDrawer from "@/components/ThemeBuilderDrawer";
import JsonLd from "@/components/JsonLd";
import { RAM_PROFILE } from "@/data/ramPortfolio";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://rampalla.in";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Ram Palla — Digital Marketing Executive | SEO, AEO, GEO, ASO & Paid Growth",
    template: "%s",
  },
  description:
    "Portfolio of Ram Palla, Digital Marketing Executive with 5+ years of experience in Technical SEO, AEO/GEO/LLMO, ASO, Google App & Search Ads, and Meta Ads.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: BASE_URL,
    siteName: "Ram Palla",
    title: "Ram Palla — Digital Marketing Executive | SEO, AEO, GEO, ASO & Paid Growth",
    description:
      "5+ years driving 20-day Google blog rankings, +150% app installs, 40%–50% lower CPI, and +35% Target ROAS across SEO, ASO, Google Ads & Meta Ads.",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ram Palla — Digital Marketing Executive",
    description:
      "SEO, AEO, GEO, LLMO, ASO & Paid Growth portfolio — 20-day Google rankings, +150% app installs, 40%–50% lower CPI.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: RAM_PROFILE.name,
  jobTitle: RAM_PROFILE.role,
  url: BASE_URL,
  email: RAM_PROFILE.email,
  telephone: `+91-${RAM_PROFILE.phone}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "House No - 18-12-10A, Lakhsmi Talkis Back Side, Pattikonda",
    addressLocality: "Kurnool",
    addressRegion: "Andhra Pradesh",
    postalCode: "518380",
    addressCountry: "IN",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Gujarat Technology University",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Veer Narmad South Gujarat University",
    },
  ],
  knowsAbout: [
    "Search Engine Optimization (SEO)",
    "Answer Engine Optimization (AEO)",
    "Generative Engine Optimization (GEO)",
    "Large Language Model Optimization (LLMO)",
    "App Store Optimization (ASO)",
    "Google App Campaigns",
    "Meta Ads (Facebook & Instagram)",
    "Social Media Marketing",
  ],
  knowsLanguage: RAM_PROFILE.languages,
};

const themeInitScript = `(function(){try{var r=document.documentElement,raw=localStorage.getItem('ram-theme-config-v2');if(raw){var c=JSON.parse(raw);if(c.mode==='dark'||c.mode==='light')r.setAttribute('data-theme',c.mode);if(c.experience)r.setAttribute('data-experience',c.experience);if(c.accent)r.style.setProperty('--accent',c.accent);if(c.customBg)r.style.setProperty('--paper',c.customBg);if(c.customCard)r.style.setProperty('--card',c.customCard);if(c.customInk)r.style.setProperty('--ink',c.customInk);return;}var d=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;r.setAttribute('data-theme',d?'dark':'light');r.setAttribute('data-experience','studio');}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-experience="studio"
      suppressHydrationWarning
      className={`${interTight.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <JsonLd data={personJsonLd} />
      </head>
      <body>
        <ThemeProvider>
          <SmoothScrollProvider>
            {children}
            <ThemeBuilderDrawer />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
