import { HouseHistorySection } from './HouseHistorySection';
import { CommitmentsSection } from './CommitmentsSection';
import { StagesSection } from './StagesSection';

export function Spaces({ onNavigate }) {
  return (
    <>
      <HouseHistorySection />
      <CommitmentsSection />
      <StagesSection onNavigate={onNavigate} />
    </>
  );
}
