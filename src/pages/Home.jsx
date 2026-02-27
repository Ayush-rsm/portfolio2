import { AboutSection } from "../components/AboutSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";
import { HeroSection } from "../components/HeroSection";
import InternshipSection from "../components/InternshipSection";
import { Navbar } from "../components/Navbar";
import { ProjectsSection } from "../components/ProjectSection";
import { SkillsSection } from "../components/SkillsSection";

export const Home = () => {
  return (
    <div className="min-h-screen bg-[#050A0F] text-[#EAEAEA] overflow-x-hidden">
      


      <Navbar />

      <main>
        <HeroSection />
        <ProjectsSection />
        <InternshipSection />
        <AboutSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <Footer />

    </div>
  );
};