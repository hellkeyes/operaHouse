import { useMemo, useState } from 'react';
import { showsContent } from '../../content/shows';
import { getSeededReservedSeats, seatingContent } from '../../content/seating';
import { handleClientNavigation } from '../../utils/navigation';
import { AuditoriumOverview } from './seating/AuditoriumOverview';
import { SeatGrid } from './seating/SeatGrid';
import { SelectionSummary } from './seating/SelectionSummary';

function parseDateTile(dateString) {
  const match = dateString.match(/^([A-Za-z]+),\s+(\d{1,2})\s+([A-Za-z]+)/);
  if (!match) return { weekday: '', day: dateString, month: '' };
  return {
    weekday: match[1].slice(0, 3).toUpperCase(),
    day: match[2].padStart(2, '0'),
    month: match[3].slice(0, 3).toUpperCase(),
  };
}

export function SeatSelectionPage({ showId, initialDateIndex = 0, onNavigate }) {
  const show = showsContent.items.find((item) => item.id === showId);
  const { labels, maxSelection, halls } = seatingContent;

  const [selectedDateIdx, setSelectedDateIdx] = useState(() => {
    if (!show || initialDateIndex < 0 || initialDateIndex >= show.venue.dates.length) {
      return 0;
    }
    return initialDateIndex;
  });

  const hall = show ? halls[show.venue.hallId] : null;
  const [activeTierId, setActiveTierId] = useState(() => (hall ? hall.tiers[0].id : ''));
  const [selectedByDate, setSelectedByDate] = useState({});
  const [heldByDate, setHeldByDate] = useState({});
  const [limitNotice, setLimitNotice] = useState(false);
  const [holdConfirmed, setHoldConfirmed] = useState(false);

  const dateKey = `${showId}-${selectedDateIdx}`;

  const reservedSet = useMemo(() => {
    if (!hall || !show) return new Set();
    const seeded = getSeededReservedSeats(hall, show.id, selectedDateIdx);
    const localHeld = heldByDate[dateKey] || [];
    localHeld.forEach((id) => seeded.add(id));
    return seeded;
  }, [hall, show, selectedDateIdx, heldByDate, dateKey]);

  if (!show || !hall) {
    const { notFound } = showsContent;
    return (
      <section className="show-not-found" aria-labelledby="show-not-found-heading">
        <div className="show-detail-container">
          <h1 id="show-not-found-heading" className="show-detail-title">
            {notFound.heading}
          </h1>
          <p className="show-venue-note">{notFound.message}</p>
          <div className="show-detail-cta">
            <a
              href={notFound.backHref}
              className="btn-oxblood"
              onClick={(event) => handleClientNavigation(event, notFound.backHref, onNavigate)}
            >
              {notFound.backLabel}
            </a>
          </div>
        </div>
      </section>
    );
  }

  const activeTier = hall.tiers.find((t) => t.id === activeTierId) || hall.tiers[0];
  const selectedIds = selectedByDate[dateKey] || [];

  const allSeatsMap = new Map();
  hall.tiers.forEach((tier) => {
    tier.rows.forEach((row) => {
      row.seats.forEach((seat) => {
        allSeatsMap.set(seat.id, seat);
      });
    });
  });

  const selectedSeats = selectedIds.map((id) => allSeatsMap.get(id)).filter(Boolean);

  const handleDateChange = (idx) => {
    setSelectedDateIdx(idx);
    setLimitNotice(false);
    setHoldConfirmed(false);
  };

  const handleToggleSeat = (seat) => {
    setHoldConfirmed(false);
    setSelectedByDate((prev) => {
      const current = prev[dateKey] || [];
      if (current.includes(seat.id)) {
        setLimitNotice(false);
        return { ...prev, [dateKey]: current.filter((id) => id !== seat.id) };
      }
      if (current.length >= maxSelection) {
        setLimitNotice(true);
        return prev;
      }
      setLimitNotice(false);
      return { ...prev, [dateKey]: [...current, seat.id] };
    });
  };

  const handleClear = () => {
    setLimitNotice(false);
    setSelectedByDate((prev) => ({ ...prev, [dateKey]: [] }));
  };

  const handleHoldSeats = () => {
    if (selectedIds.length === 0) return;
    setHeldByDate((prev) => {
      const existing = prev[dateKey] || [];
      return { ...prev, [dateKey]: Array.from(new Set([...existing, ...selectedIds])) };
    });
    setSelectedByDate((prev) => ({ ...prev, [dateKey]: [] }));
    setLimitNotice(false);
    setHoldConfirmed(true);
  };

  return (
    <article className="seating-page" aria-labelledby="seating-page-title">
      <div className="seating-container">
        <a
          href={`/shows/${show.id}`}
          className="link-quiet show-detail-back"
          onClick={(event) => handleClientNavigation(event, `/shows/${show.id}`, onNavigate)}
        >
          {labels.backToShow}
        </a>

        <header className="seating-header">
          <div>
            <h1 id="seating-page-title" className="seating-title">
              {show.title}
            </h1>
            <p className="seating-subtitle">
              {hall.name} — {hall.architectureNote} ({hall.totalSeats} {labels.totalSeatsLabel})
            </p>
          </div>
        </header>

        {/* BookMyShow-style calendar date tiles + curtain time slot */}
        <div className="bms-schedule-picker">
          <div className="bms-date-row" role="tablist" aria-label={labels.dateStripLabel}>
            {show.venue.dates.map((entry, idx) => {
              const isSelected = idx === selectedDateIdx;
              const tile = parseDateTile(entry.date);
              return (
                <button
                  key={`${entry.date}-${entry.time}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`${entry.date} at ${entry.time}`}
                  className={`bms-date-tile${isSelected ? ' bms-date-tile--active' : ''}`}
                  onClick={() => handleDateChange(idx)}
                >
                  <span className="bms-date-weekday">{tile.weekday}</span>
                  <span className="bms-date-num">{tile.day}</span>
                  <span className="bms-date-month">{tile.month}</span>
                </button>
              );
            })}
          </div>

          <div className="bms-time-row" aria-live="polite">
            <span className="bms-time-slot">{show.venue.dates[selectedDateIdx].time}</span>
            <span className="bms-time-venue">{hall.name}</span>
          </div>
        </div>

        {/* Main Hall gets the interactive Horseshoe Tier Map; Chapel & Studio go straight to rows */}
        {hall.isHorseshoe && (
          <AuditoriumOverview
            hall={hall}
            activeTierId={activeTier.id}
            onSelectTier={setActiveTierId}
            reservedSet={reservedSet}
            labels={labels}
          />
        )}

        <div className="seating-tier-header">
          <h2 className="seating-tier-title">{activeTier.name}</h2>
          <p className="seating-tier-note">
            {activeTier.note} ({activeTier.capacity} {labels.totalSeatsLabel})
          </p>
        </div>

        <SeatGrid
          tier={activeTier}
          isHorseshoe={hall.isHorseshoe}
          selectedIds={selectedIds}
          reservedSet={reservedSet}
          onToggleSeat={handleToggleSeat}
          labels={labels}
        />

        <SelectionSummary
          hall={hall}
          selectedSeats={selectedSeats}
          maxSelection={maxSelection}
          limitNotice={limitNotice}
          holdConfirmed={holdConfirmed}
          onClear={handleClear}
          onHoldSeats={handleHoldSeats}
          onResetHold={() => setHoldConfirmed(false)}
          labels={labels}
        />
      </div>
    </article>
  );
}
