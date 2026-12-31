import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { HeroSection } from '../sections/HeroSection';
import { EventMarquee } from '../components/EventMarquee';
import { StatsSection } from '../sections/StatsSection';
import { HomeSectionHub } from '../components/HomeSectionHub';
import { ContactSection } from '../sections/ContactSection';

export function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#contact' || location.search.includes('interest=')) {
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  }, [location.hash, location.search]);

  return (
    <>
      <SeoHead
        title="ANTIDOTE ENTERTAINMENT — Event Management & Experiences | Pune"
        description="Antidote Entertainment is a leading event management company in Pune. Music festivals, Holi celebrations, Garba nights, college events, nightlife, and brand activations."
      />
      <HeroSection />
      <EventMarquee />
      <StatsSection />
      <HomeSectionHub />
      <ContactSection />
    </>
  );
}
