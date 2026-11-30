import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhoIHelp } from './components/WhoIHelp';
import { ServicesAndFees } from './components/ServicesAndFees';
import { WellnessResources } from './components/WellnessResources';
import { AboutSection } from './components/AboutSection';
import { Testimonials } from './components/Testimonials';
import { WhatToExpect } from './components/WhatToExpect';
import { FaqAccordion } from './components/FaqAccordion';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { WhatsAppFab } from './components/WhatsAppFab';
import type { ServiceOptionValue } from './data/practiceData';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceOptionValue>(
    'Free 15-Min Intro Call'
  );

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const headings = Array.from(document.querySelectorAll<HTMLElement>('.heading-section'));
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.reveal = 'visible';
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    const viewportCutoff = window.innerHeight * 0.94;
    for (const heading of headings) {
      const rect = heading.getBoundingClientRect();
      if (rect.top <= viewportCutoff) {
        heading.dataset.reveal = 'visible';
      } else {
        heading.dataset.reveal = 'pending';
        observer.observe(heading);
      }
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8F7F4] text-[#1A2421]">
      <Navbar />
      <main id="main-content" className="pb-14 md:pb-0">
        <Hero />
        <WhoIHelp />
        <ServicesAndFees onSelectService={setSelectedService} />
        <WellnessResources onSelectService={setSelectedService} />
        <AboutSection />
        <Testimonials />
        <WhatToExpect />
        <FaqAccordion />
        <BookingSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>
      <Footer />
      <MobileStickyBar />
      <WhatsAppFab />
    </div>
  );
}
