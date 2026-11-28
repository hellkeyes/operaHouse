export function SelectionSummary({
  hall,
  selectedSeats,
  maxSelection,
  limitNotice,
  holdConfirmed,
  onClear,
  onHoldSeats,
  onResetHold,
  labels,
}) {
  return (
    <aside className="seating-summary-bar" aria-label={labels.summaryHeading}>
      <div className="seating-legend">
        <span className="legend-item">
          <span className="legend-swatch legend-swatch--available" aria-hidden="true" />
          <span>{labels.legendAvailable}</span>
        </span>
        <span className="legend-item">
          <span className="legend-swatch legend-swatch--selected" aria-hidden="true" />
          <span>{labels.legendSelected}</span>
        </span>
        <span className="legend-item">
          <span className="legend-swatch legend-swatch--reserved" aria-hidden="true" />
          <span>{labels.legendReserved}</span>
        </span>
      </div>

      <div className="seating-summary-main">
        <div className="seating-summary-info">
          <div className="seating-summary-header">
            <h2 className="seating-summary-heading">{labels.summaryHeading}</h2>
            <span className="seating-summary-count">
              {selectedSeats.length} / {maxSelection} {labels.totalSeatsLabel}
            </span>
          </div>

          {limitNotice && (
            <p className="seating-limit-notice" role="status">
              {labels.maxReachedPrefix} ({maxSelection}).
            </p>
          )}

          {holdConfirmed ? (
            <div className="seating-hold-notice" role="status">
              <p className="seating-hold-title">{labels.heldConfirmationTitle}</p>
              <p className="seating-hold-body">{labels.heldConfirmationBody}</p>
            </div>
          ) : selectedSeats.length === 0 ? (
            <p className="seating-empty-text">
              {labels.emptySelection} ({hall.name}, {hall.totalSeats} {labels.totalSeatsLabel})
            </p>
          ) : (
            <ul className="selected-seats-list">
              {selectedSeats.map((seat) => {
                const tier = hall.tiers.find((t) => t.id === seat.tierId);
                return (
                  <li key={seat.id} className="selected-seat-tag">
                    <span>{tier ? tier.name : seat.tierId}</span>
                    <span>
                      {seat.row}
                      {seat.number}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="seating-summary-actions">
          {holdConfirmed ? (
            <button type="button" className="btn-night" onClick={onResetHold}>
              {labels.selectAnotherAction}
            </button>
          ) : (
            <>
              {selectedSeats.length > 0 && (
                <button type="button" className="link-quiet seating-clear-btn" onClick={onClear}>
                  {labels.clearAction}
                </button>
              )}
              <button
                type="button"
                disabled={selectedSeats.length === 0}
                className="btn-oxblood seating-hold-btn"
                onClick={onHoldSeats}
              >
                {labels.holdAction}
              </button>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
