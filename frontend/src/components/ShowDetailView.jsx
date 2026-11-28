import { handleClientNavigation } from '../utils/navigation';

export function ShowDetailView({ show, labels, onNavigate }) {
  return (
    <article className="show-detail-page" aria-labelledby="show-detail-title">
      {/* Top Opera Spread: Left Persuasive Synopsis + Right Stage Image */}
      <section className="show-detail-hero">
        <div className="show-detail-container">
          <a
            href="/#ongoing-shows"
            className="link-quiet show-detail-back"
            onClick={(event) => handleClientNavigation(event, '/#ongoing-shows', onNavigate)}
          >
            {labels.backToSeason}
          </a>

          <div className="show-detail-grid">
            <div className="show-detail-lead">
              <h1 id="show-detail-title" className="show-detail-title">
                {show.title}
              </h1>
              <p className="show-detail-composer">{show.composer}</p>

              <div className="show-detail-synopsis">
                {show.synopsis.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="show-detail-cta">
                <a
                  href={`/shows/${show.id}/seats`}
                  className="btn-oxblood"
                  onClick={(event) =>
                    handleClientNavigation(event, `/shows/${show.id}/seats`, onNavigate)
                  }
                >
                  {labels.reserveLabel}
                </a>
              </div>

              <dl className="show-detail-specs">
                <div className="show-spec-item">
                  <dt>{labels.formLabel}</dt>
                  <dd>{show.operaForm}</dd>
                </div>
                <div className="show-spec-item">
                  <dt>{labels.languageLabel}</dt>
                  <dd>{show.language}</dd>
                </div>
                <div className="show-spec-item">
                  <dt>{labels.durationLabel}</dt>
                  <dd>{show.duration}</dd>
                </div>
              </dl>
            </div>

            <div className="show-detail-media">
              <img
                src={show.image.src}
                alt={show.image.alt}
                className="show-detail-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Venue & Performance Schedule */}
      <section className="show-detail-section" aria-labelledby="show-venue-heading">
        <div className="show-detail-container">
          <h2 id="show-venue-heading" className="show-detail-section-heading">
            {labels.venueHeading}
          </h2>

          <div className="show-venue-grid">
            <div className="show-venue-col">
              <span className="show-meta-label">{labels.hallLabel}</span>
              <h3 className="show-venue-name">{show.venue.name}</h3>
              <p className="show-venue-capacity">{show.venue.capacity}</p>
              <p className="show-venue-note">{show.venue.acousticNote}</p>
              <div className="show-venue-link">
                <a
                  href={show.venue.href}
                  className="link-brass"
                  onClick={(event) =>
                    handleClientNavigation(event, show.venue.href, onNavigate)
                  }
                >
                  {labels.exploreHallLabel}
                </a>
              </div>
            </div>

            <div className="show-venue-col">
              <span className="show-meta-label">{labels.scheduleLabel}</span>
              <ul className="show-dates-list">
                {show.venue.dates.map((entry, idx) => {
                  const dateHref = `/shows/${show.id}/seats?date=${idx}`;
                  return (
                    <li key={`${entry.date}-${entry.time}`}>
                      <a
                        href={dateHref}
                        className="show-date-row show-date-row--link"
                        onClick={(event) =>
                          handleClientNavigation(event, dateHref, onNavigate)
                        }
                      >
                        <span>{entry.date}</span>
                        <span className="show-date-time">{entry.time}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>

              <span className="show-meta-label show-meta-label--spaced">
                {labels.doorsLabel}
              </span>
              <p className="show-venue-note">{show.venue.doorsNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cast, Orchestration & Reservations */}
      <section className="show-detail-section" aria-labelledby="show-cast-heading">
        <div className="show-detail-container">
          <div className="show-cast-layout">
            <div>
              <h2 id="show-cast-heading" className="show-detail-section-heading">
                {labels.castHeading}
              </h2>

              <ul className="show-cast-list">
                {show.cast.map((member) => (
                  <li key={`${member.role}-${member.artist}`} className="show-cast-row">
                    <span className="show-cast-role">{member.role}</span>
                    <span className="show-cast-artist">{member.artist}</span>
                    <span className="show-cast-voice">{member.voice}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div id="show-reservations" className="show-notes-col">
              <div className="show-note-block">
                <h3 className="show-meta-label">{labels.orchestrationHeading}</h3>
                <p className="show-venue-note">{show.orchestration}</p>
              </div>

              <div className="show-note-block">
                <h3 className="show-meta-label">{labels.bookingHeading}</h3>
                <p className="show-venue-note">{show.reservationNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
