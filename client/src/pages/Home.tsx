/*
 * Home — Brasil Forte Portas (Modern Tech)
 * Design: Clean, minimal, tech-forward
 * Inspired by Apple, Stripe, BMW
 */

import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturedCollection from "@/components/FeaturedCollection";
import SpecsSection from "@/components/SpecsSection";
import ProcessSection from "@/components/ProcessSection";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <FeaturedCollection />
        <SpecsSection />
        <ProcessSection />
        <ContactFooter />
      </main>
    </div>
  );
}
