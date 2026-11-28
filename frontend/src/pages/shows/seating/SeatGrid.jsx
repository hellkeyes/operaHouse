export function SeatGrid({
  tier,
  isHorseshoe,
  selectedIds,
  reservedSet,
  onToggleSeat,
  labels,
}) {
  return (
    <div className="seat-grid-shell">
      <div className="seat-stage-banner" aria-hidden="true">
        <span className="seat-stage-arc" />
        <span className="seat-stage-caption">{labels.stageLabel}</span>
      </div>

      <div
        className={`seat-rows-wrap${isHorseshoe ? ' seat-rows-wrap--horseshoe' : ''}`}
        role="group"
        aria-label={tier.name}
      >
        {tier.rows.map((rowObj) => {
          const totalInRow = rowObj.seats.length;
          return (
            <div key={rowObj.row} className="seat-row">
              <span className="seat-row-label" aria-hidden="true">
                {rowObj.row}
              </span>

              <div className="seat-row-buttons">
                {rowObj.seats.map((seat, idx) => {
                  const isReserved = reservedSet.has(seat.id);
                  const isSelected = selectedIds.includes(seat.id);
                  const hasAisleGap = idx === rowObj.aisleAfter;

                  /* Gentle horseshoe parabola dip toward the center of the row */
                  let curveY = 0;
                  if (isHorseshoe && tier.curveStrength > 0 && totalInRow > 1) {
                    const normalized = (idx / (totalInRow - 1)) * 2 - 1;
                    curveY = Math.round((1 - normalized * normalized) * tier.curveStrength);
                  }

                  const stateClass = isReserved
                    ? 'seat-btn--reserved'
                    : isSelected
                      ? 'seat-btn--selected'
                      : 'seat-btn--available';

                  const stateLabel = isReserved
                    ? labels.legendReserved
                    : isSelected
                      ? labels.legendSelected
                      : labels.legendAvailable;

                  return (
                    <button
                      key={seat.id}
                      type="button"
                      disabled={isReserved}
                      aria-pressed={isSelected}
                      aria-label={`${tier.name}, Row ${seat.row}, Seat ${seat.number}, ${stateLabel}`}
                      title={`${tier.name} · Row ${seat.row} · Seat ${seat.number}`}
                      style={curveY ? { transform: `translateY(${curveY}px)` } : undefined}
                      className={`seat-btn ${stateClass}${hasAisleGap ? ' seat-btn--aisle' : ''}`}
                      onClick={() => onToggleSeat(seat)}
                    >
                      <span className="seat-btn-num">{seat.number}</span>
                    </button>
                  );
                })}
              </div>

              <span className="seat-row-label" aria-hidden="true">
                {rowObj.row}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
