import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { TreatmentsSection } from "./components/TreatmentsSection";
import { WhiteningComparisonSection } from "./components/WhiteningComparisonSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { FirstVisitSection } from "./components/FirstVisitSection";
import { LocationSection } from "./components/LocationSection";
import { FinalCtaSection } from "./components/FinalCtaSection";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { useScrollReveal } from "./hooks/useScrollReveal";

export function App() {
  useScrollReveal();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#010F32]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <TreatmentsSection />
        <WhiteningComparisonSection />
        <ExperienceSection />
        <FirstVisitSection />
        <LocationSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
