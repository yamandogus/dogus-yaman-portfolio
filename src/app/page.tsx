'use client'

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import ProjectsSection from "./components/ProjectsSection";
import TechStack from "./components/TechStack";
import WorkExperience from "./components/WorkExperience";

export default function Home() {
  return (
    <>
      {/* Container sections with max-w-7xl */}
      <div className="max-w-7xl mx-auto px-4">
        <Navbar />
        <HeroSection />
        <ProjectsSection />
        <WorkExperience />
        <ServicesSection />
      </div>
      
      {/* Full-width TechStack section */}
      <TechStack />
      
      {/* Footer */}
      <div className="max-w-7xl mx-auto px-4">
        <footer className="mt-16 py-8 border-t border-gray-600 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Doğuş Yaman.
          </p>
        </footer>
      </div>
    </>
  );
}
