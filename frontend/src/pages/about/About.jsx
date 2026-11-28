import { AboutHeroSection } from './AboutHeroSection';
import { AboutFoundingSection } from './AboutFoundingSection';
import { AboutPillarsSection } from './AboutPillarsSection';
import { AboutLeadershipSection } from './AboutLeadershipSection';

export function About({ onNavigate }) {
  return (
    <>
      <AboutHeroSection />
      <AboutFoundingSection />
      <AboutPillarsSection onNavigate={onNavigate} />
      <AboutLeadershipSection />
    </>
  );
}
