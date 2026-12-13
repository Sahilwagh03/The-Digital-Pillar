import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import Footer from "@/components/sections/footer";
import { SmoothScroll } from "@/components/common/smooth-scroll";
import { CustomCursor } from "@/components/common/custom-cursor";
import { WhatsAppButton } from "@/components/common/whatsapp-button";
import { LocalBusinessJsonLd } from "@/components/seo/json-ld";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const getBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.startsWith("http")
      ? process.env.NEXT_PUBLIC_SITE_URL
      : `https://${process.env.NEXT_PUBLIC_SITE_URL}`;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "https://thedigitalpillar.com";
};

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: "Digital Marketing Agency in Pune | The Digital Pillar",
    template: "%s | The Digital Pillar",
  },
  description:
    "Full-service digital marketing agency in Karvenagar, Pune helping businesses grow with paid ads, social media, branding, web development, and AI automation.",
  keywords: [
    "Digital Marketing Agency in Pune",
    "Performance Marketing Agency Pune",
    "Meta Ads Agency Pune",
    "Google Ads Management Pune",
    "Personal Branding Agency Pune",
    "Social Media Marketing Pune",
    "Video Production Pune",
    "Real Estate Marketing Agency Pune",
    "Restaurant Marketing Pune",
    "AI Automation Agency Pune",
    "Website Development Company Pune",
    "The Digital Pillar",
  ],
  authors: [{ name: "The Digital Pillar", url: "https://thedigitalpillar.com" }],
  creator: "The Digital Pillar",
  publisher: "The Digital Pillar",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Digital Marketing Agency in Pune | The Digital Pillar",
    description:
      "Full-service digital marketing, paid ads, personal branding, video production, and AI automation agency in Pune, serving brands across Pune, Mumbai, and India.",
    url: "https://thedigitalpillar.com",
    siteName: "The Digital Pillar",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/why-choose-us.jpg",
        width: 1200,
        height: 630,
        alt: "The Digital Pillar digital marketing agency team in Pune",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Pune | The Digital Pillar",
    description:
      "Performance marketing, social media, branding, web development, and video production agency in Pune, Maharashtra.",
    images: ["/why-choose-us.jpg"],
  },
  verification: {
    google: "googlea8e267ae05bded5f",
  },
  other: {
    "geo.region": "IN-MH",
    "geo.placename": "Pune, Maharashtra, India",
    "geo.position": "18.4891;73.8184",
    ICBM: "18.4891, 73.8184",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${inter.variable} antialiased dark`}
    >
      <head>
        <link rel="preconnect" href="https://ik.imagekit.io" crossOrigin="" />
        <link rel="dns-prefetch" href="https://ik.imagekit.io" />
        <GoogleAnalytics />
      </head>
      <body className="min-h-full flex flex-col font-primary bg-[#07080d] text-white relative">
        {/* LocalBusiness Schema JSON-LD for Local Search & Maps Rankings */}
        <LocalBusinessJsonLd />
        {/* Global Uniform Atmospheric Background (Fixed across entire site) */}
        <div
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
          aria-hidden="true"
        >
          {/* Base Midnight Background */}
          <div className="absolute inset-0 bg-[#07080d]" />

          {/* Top Atmospheric Radial Glow from Reference Palette */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[140vw] h-[90vh] bg-[radial-gradient(ellipse_85%_65%_at_50%_0%,#1c243d_0%,#13192b_38%,#0d121f_65%,transparent_100%)] opacity-95" />

          {/* Subtle Ambient Depth Glow */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120vw] h-[60vh] bg-[radial-gradient(ellipse_75%_50%_at_50%_100%,rgba(24,32,55,0.3)_0%,rgba(13,18,31,0.1)_50%,transparent_100%)] opacity-60" />
        </div>

        <CustomCursor />
        <SmoothScroll>
          <div className="relative z-10 flex flex-col min-h-screen">
            <Navbar />
            {children}
            <Footer />
            <WhatsAppButton />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}

