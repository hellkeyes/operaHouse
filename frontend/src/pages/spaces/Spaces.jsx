import { StagesSection } from './StagesSection';

export function Spaces({ onNavigate }) {
  return (
    <div className="spaces-only-top">
      <StagesSection onNavigate={onNavigate} />
    </div>
  );
}
