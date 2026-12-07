"use client";
import React from "react";
import LandingNav from "./components/Landing/LandingNav";
import HeroSection from "./components/Landing/HeroSection";
import InteractiveDemo from "./components/Landing/InteractiveDemo";
import FeaturesBento from "./components/Landing/FeaturesBento";
import LanguagesSection from "./components/Landing/LanguagesSection";
import CtaSection from "./components/Landing/CtaSection";
import Footer from "./components/Landing/Footer";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#f4f6fb] dark:bg-[#080c17] text-slate-900 dark:text-slate-100 selection:bg-violet-500 selection:text-white transition-colors duration-200">
      {/* Top Navbar */}
      <LandingNav />

      {/* Main Page Content */}
      <main className="relative overflow-hidden">
        <HeroSection />
        <InteractiveDemo />
        <FeaturesBento />
        <LanguagesSection />
        <CtaSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
