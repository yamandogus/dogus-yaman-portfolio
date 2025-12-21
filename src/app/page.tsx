import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProjectsSection from "./components/ProjectsSection";
import WorkExperience from "./components/WorkExperience";
import TechStack from "./components/TechStack";
import ServicesSection from "./components/ServicesSection";
import GitHubProfile from "./components/GitHubProfile";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HeroSection />
        <ProjectsSection />
        <WorkExperience />
        <TechStack />
        <ServicesSection />
        <GitHubProfile />
      </div>
      <Footer />
    </main>
  );
}
