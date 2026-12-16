import { useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { CulturalSection } from './components/sections/CulturalSection';
import { ExploreTenerifeSection } from './components/sections/ExploreTenerifeSection';
import { GoalsSection } from './components/sections/GoalsSection';
import { GoodToKnowSection } from './components/sections/GoodToKnowSection';
import { HeroSection } from './components/sections/HeroSection';
import { OutcomesSection } from './components/sections/OutcomesSection';
import { ParticipantsSection } from './components/sections/ParticipantsSection';
import { ScheduleSection } from './components/sections/ScheduleSection';
import { TravelMapSection } from './components/sections/TravelMapSection';
import { VenueSection } from './components/sections/VenueSection';
import { NAV_ITEMS } from './data/infopackData';

export default function App() {
  const [activeSectionId, setActiveSectionId] = useState<string>('why');

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSectionId(id);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 },
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-paper text-charcoal">
      <Navbar activeSectionId={activeSectionId} />
      <HeroSection />
      <main className="flex-1">
        <AboutSection />
        <ParticipantsSection />
        <GoalsSection />
        <ScheduleSection />
        <OutcomesSection />
        <VenueSection />
        <TravelMapSection />
        <ExploreTenerifeSection />
        <CulturalSection />
        <GoodToKnowSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
