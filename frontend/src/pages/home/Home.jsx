import { HeroSection } from './HeroSection';
import { HouseIntroSection } from './HouseIntroSection';
import { OngoingShowsSection } from './OngoingShowsSection';
import { PatronageSection } from './PatronageSection';
import { NewsletterSection } from './NewsletterSection';

export function Home({ onNavigate }) {
  return (
    <>
      <HeroSection />
      <HouseIntroSection onNavigate={onNavigate} />
      <OngoingShowsSection onNavigate={onNavigate} />
      <PatronageSection onNavigate={onNavigate} />
      <NewsletterSection />
    </>
  );
}
