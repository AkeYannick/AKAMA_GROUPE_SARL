// src/app/page.tsx
import { Footer } from '@/components/layout/Footer';
import { Reveal } from '@/components/motion/Reveal';
import { AboutSection } from '@/components/Sections/Aboutsection';
import { FaqSection } from '@/components/Sections/Faqsection';
import { HeroSection } from '@/components/Sections/Herosection';
import { PartenaireSection } from '@/components/Sections/partenairesection';
import { SectionContact } from '@/features/contact/components/Contactsection';
import { ServicesSection } from '@/features/services/components/ServicesSection';

export default function HomePage() {
  return (
    <main>
      <Reveal>
        <HeroSection />
      </Reveal>
      <Reveal>
        <ServicesSection />
      </Reveal>
      <Reveal>
        <AboutSection />
      </Reveal>
      <Reveal>
        <PartenaireSection />
      </Reveal>
      <Reveal>
        <FaqSection />
      </Reveal>
      <SectionContact />
      <Footer />
    </main>
  );
}
