import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { HeroSection } from '../sections/HeroSection';
import { IntroSection } from '../sections/IntroSection';
import { StatsSection } from '../sections/StatsSection';
import { ExperiencesSection } from '../sections/ExperiencesSection';
import { FeaturedEventsSection } from '../sections/FeaturedEventsSection';
import { WhyAntidoteSection } from '../sections/WhyAntidoteSection';
import { PartnershipsSection } from '../sections/PartnershipsSection';
import { InstagramSection } from '../sections/InstagramSection';
import { CommunitySection } from '../sections/CommunitySection';
import { FaqSection } from '../sections/FaqSection';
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
        title="ANTIDOTE ENTERTAINMENT — Event Management &amp; Experiences | Pune"
        description="Antidote Entertainment is a leading event management company in Pune. Music festivals, Holi celebrations, Garba nights, college events, nightlife, and brand activations."
      />
      <HeroSection />
      <IntroSection />
      <StatsSection />
      <ExperiencesSection />
      <FeaturedEventsSection />
      <WhyAntidoteSection />
      <PartnershipsSection />
      <InstagramSection />
      <CommunitySection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
