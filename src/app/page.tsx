'use client'

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import ProjectsSection from "./components/ProjectsSection";
import TechStack from "./components/TechStack";
import WorkExperience from "./components/WorkExperience";

export default function Home() {
  return (
    <div className="container mx-auto px-4">
      <main className="prose prose-sm mx-auto max-w-7xl">
        <Navbar />
        <HeroSection />
        <ProjectsSection />
        <WorkExperience />
        <ServicesSection />
        <TechStack />
      </main>
      <footer className="mt-16 py-8 border-t border-gray-200 text-center">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Doğuş Yaman. Tüm hakları saklıdır.
        </p>
      </footer>
    </div>
  );
}
