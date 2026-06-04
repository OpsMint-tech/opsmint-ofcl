import FeaturesSection from "./_components/homeSection/FeatureSection";
import HeroSection from "./_components/homeSection/HeroSection";
import ServiceSection from "./_components/homeSection/ServiceSection";
import OurProcess from "./_components/homeSection/OurProcess";
import TryForFree from "./_components/homeSection/TryForFree";
import CursorFollower from "./_components/animations/CursorFollower";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "OpsMint TECH | Digital Transformation & Enterprise Tech Solutions",
  description: "OpsMint TECH accelerates enterprise growth with premium digital transformation, cloud infrastructure, AI-driven automation, and bespoke software solutions.",
  keywords: ["Digital Transformation", "Cloud Infrastructure", "AI Solutions", "Enterprise Software", "DevOps", "Web Development", "Mobile App Development", "Tech Consulting", "SEO Services", "Business Automation", "OpsMint", "OpsMint TECH"],
  authors: [{ name: "OpsMint TECH", url: "https://opsmintech.com" }],
  creator: "OpsMint TECH",
  publisher: "OpsMint TECH",
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "OpsMint TECH | Digital Transformation & Tech Solutions",
    description: "Scale your enterprise with precision. Premium digital infrastructure, AI automation, and bespoke software solutions.",
    url: "https://opsmintech.com",
    siteName: "OpsMint TECH",
    images: [
      {
        url: "https://opsmintech.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "OpsMint TECH - Engineering the Future of Enterprise",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OpsMint TECH | Enterprise Tech Solutions",
    description: "Premium digital transformation and AI-driven business solutions for modern enterprises.",
    images: ["https://opsmintech.com/og-image.png"],
    creator: "@OpsMintTech",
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
  alternates: {
    canonical: "https://opsmintech.com",
  },
};

export default function Home() {
  return (
    <main className="w-full bg-white">
      <CursorFollower />
      <HeroSection />
      <ServiceSection />
      <FeaturesSection />
      <OurProcess />
      <TryForFree />
    </main>
  );
}
