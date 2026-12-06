import type { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { NewYearOffer } from "@/components/sections/NewYearOffer";
import { OurWork } from "@/components/sections/OurWork";
import { Pricing } from "@/components/sections/Pricing";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";
import { MobileWhatsAppBar } from "@/components/sections/MobileWhatsAppBar";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "New Year Website Offer — Up to 80% OFF (Starting at ₹2,999)",
  description:
    "Limited-time New Year website offer: get a modern, mobile-friendly business website starting at ₹2,999 (up to 80% off ₹14,999). Book before 31 December 2026.",
  alternates: {
    canonical: `${siteConfig.url}/offer`,
  },
  openGraph: {
    title: "New Year Website Offer — Up to 80% OFF (Starting at ₹2,999)",
    description:
      "Get a professional, mobile-first business website starting at ₹2,999. Book before 31 December 2026.",
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "New Year Website Offer — Up to 80% OFF Starting at ₹2,999",
      },
    ],
  },
};

export default function OfferPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="pt-16">
        <NewYearOffer />
        <OurWork />
        <Pricing />
        <HowItWorks />
        <FinalCTA />
      </main>
      <Footer />
      <MobileWhatsAppBar />
    </>
  );
}
