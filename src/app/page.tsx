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
import { AlternatingSlideReveal } from "@/components/AlternatingSlideReveal";

export default function HomePage() {
  return (
    <>
      <Dock />
      <main id="main-content" className="relative">
        <Hero />
        <AlternatingSlideReveal direction="left">
          <About />
        </AlternatingSlideReveal>
        <AlternatingSlideReveal direction="right">
          <EducationTimeline />
        </AlternatingSlideReveal>
        <AlternatingSlideReveal direction="left">
          <Experience />
        </AlternatingSlideReveal>
        <AlternatingSlideReveal direction="right">
          <Skills />
        </AlternatingSlideReveal>
        <AlternatingSlideReveal direction="left">
          <Projects />
        </AlternatingSlideReveal>
        <AlternatingSlideReveal direction="right">
          <Achievements />
        </AlternatingSlideReveal>
        <AlternatingSlideReveal direction="left">
          <StatsSection />
        </AlternatingSlideReveal>
        <AlternatingSlideReveal direction="right">
          <ContactForm />
        </AlternatingSlideReveal>
      </main>
      <AlternatingSlideReveal direction="left">
        <Footer />
      </AlternatingSlideReveal>
    </>
  );
}
