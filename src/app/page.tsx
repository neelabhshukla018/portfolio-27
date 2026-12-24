import { Dock } from "@/components/Dock";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { EducationTimeline } from "@/components/EducationTimeline";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Achievements } from "@/components/Achievements";
import { StatsSection } from "@/components/StatsSection";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Dock />
      <main id="main-content" className="relative">
        <Hero />
        <About />
        <EducationTimeline />
        <Experience />
        <Skills />
        <Projects />
        <Achievements />
        <StatsSection />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
