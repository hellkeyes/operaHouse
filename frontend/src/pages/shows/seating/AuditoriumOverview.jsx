export function AuditoriumOverview({
  hall,
  activeTierId,
  onSelectTier,
  reservedSet,
  labels,
}) {
  const getTierAvailableCount = (tier) => {
    let available = 0;
    tier.rows.forEach((row) => {
      row.seats.forEach((seat) => {
        if (!reservedSet.has(seat.id)) available += 1;
      });
    });
    return available;
  };

  /* SVG horseshoe tier bands matching the 4 concentric levels of The Main Hall */
  const svgTiers = [
    {
      id: 'gallery',
      d: 'M 42 150 A 198 188 0 0 0 438 150 L 408 150 A 168 158 0 0 1 72 150 Z',
      labelY: 315,
    },
    {
      id: 'upper-circle',
      d: 'M 78 148 A 162 152 0 0 0 402 148 L 372 148 A 132 124 0 0 1 108 148 Z',
      labelY: 280,
    },
    {
      id: 'dress-circle',
      d: 'M 114 146 A 126 118 0 0 0 366 146 L 336 146 A 96 90 0 0 1 144 146 Z',
      labelY: 246,
    },
    {
      id: 'stalls',
      d: 'M 150 144 A 90 84 0 0 0 330 144 L 302 120 L 178 120 Z',
      labelY: 204,
    },
  ];

  return (
    <div className="auditorium-overview">
      <div className="auditorium-diagram-wrap">
        <svg
          viewBox="0 0 480 355"
          className="auditorium-svg"
          role="img"
          aria-label={`${hall.name} — ${labels.tierOverviewLabel}`}
        >
          {/* Stage & Orchestra Pit */}
          <path
            d="M 130 42 L 350 42 L 334 92 Q 240 108 146 92 Z"
            className="svg-stage-apron"
          />
          <text x="240" y="72" textAnchor="middle" className="svg-stage-text">
            {labels.stageLabel}
          </text>

          {svgTiers.map((shape) => {
            const tier = hall.tiers.find((t) => t.id === shape.id);
            if (!tier) return null;
            const isActive = tier.id === activeTierId;
            return (
              <g
                key={tier.id}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                aria-label={`${tier.name}, ${tier.capacity} ${labels.totalSeatsLabel}`}
                className={`svg-tier-group${isActive ? ' svg-tier-group--active' : ''}`}
                onClick={() => onSelectTier(tier.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelectTier(tier.id);
                  }
                }}
              >
                <path d={shape.d} className="svg-tier-path" />
                <text x="240" y={shape.labelY} textAnchor="middle" className="svg-tier-label">
                  {tier.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="tier-selector-list" role="tablist" aria-label={labels.tierOverviewLabel}>
        {hall.tiers.map((tier) => {
          const isActive = tier.id === activeTierId;
          const available = getTierAvailableCount(tier);
          return (
            <button
              key={tier.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`tier-tab${isActive ? ' tier-tab--active' : ''}`}
              onClick={() => onSelectTier(tier.id)}
            >
              <span className="tier-tab-top">
                <span className="tier-tab-name">{tier.name}</span>
                <span className="tier-tab-capacity">
                  {tier.capacity} {labels.totalSeatsLabel}
                </span>
              </span>
              <span className="tier-tab-meta">
                {tier.note} — {available} {labels.seatsAvailableUnit}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
