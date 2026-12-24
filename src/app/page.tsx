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
import { ScrollDissolveReveal } from "@/components/ScrollDissolveReveal";

export default function HomePage() {
  return (
    <>
      <Dock />
      <main id="main-content" className="relative">
        <ScrollDissolveReveal
          fromColor="#EAE6DD"
          sheetColor="#F5F3EE"
          animateOnMount
          mountDuration={0.9}
        >
          <Hero />
        </ScrollDissolveReveal>
        <ScrollDissolveReveal fromColor="#F5F3EE" sheetColor="#FFFFFF">
          <About />
        </ScrollDissolveReveal>
        <ScrollDissolveReveal fromColor="#FFFFFF" sheetColor="#F5F3EE">
          <EducationTimeline />
        </ScrollDissolveReveal>
        <ScrollDissolveReveal fromColor="#F5F3EE" sheetColor="#FFFFFF">
          <Experience />
        </ScrollDissolveReveal>
        <ScrollDissolveReveal fromColor="#FFFFFF" sheetColor="#F5F3EE">
          <Skills />
        </ScrollDissolveReveal>
        <ScrollDissolveReveal fromColor="#F5F3EE" sheetColor="#FFFFFF">
          <Projects />
        </ScrollDissolveReveal>
        <ScrollDissolveReveal
          fromColor="#FFFFFF"
          sheetColor="#20211F"
          isDark
          edgeColor="#D97745"
        >
          <Achievements />
        </ScrollDissolveReveal>
        <ScrollDissolveReveal fromColor="#20211F" sheetColor="#F5F3EE">
          <StatsSection />
        </ScrollDissolveReveal>
        <ScrollDissolveReveal fromColor="#F5F3EE" sheetColor="#FFFFFF">
          <ContactForm />
        </ScrollDissolveReveal>
      </main>
      <ScrollDissolveReveal fromColor="#FFFFFF" sheetColor="#F5F3EE">
        <Footer />
      </ScrollDissolveReveal>
    </>
  );
}
