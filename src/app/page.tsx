import { Dock } from "@/components/Dock";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { EducationTimeline } from "@/components/EducationTimeline";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { CertificatesGallery } from "@/components/CertificatesGallery";
import { getCertificates } from "@/lib/certificates";
import { StatsSection } from "@/components/StatsSection";
import { ContactForm } from "@/components/ContactForm";
import { AlternatingSlideReveal } from "@/components/AlternatingSlideReveal";

export default function HomePage() {
  const certificates = getCertificates();

  return (
    <>
      <Dock />
      <main id="main-content" className="pb-dock-safe relative">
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
          <CertificatesGallery certificates={certificates} />
        </AlternatingSlideReveal>
        <AlternatingSlideReveal direction="left">
          <StatsSection />
        </AlternatingSlideReveal>
        <AlternatingSlideReveal direction="right">
          <ContactForm />
        </AlternatingSlideReveal>
      </main>
    </>
  );
}
