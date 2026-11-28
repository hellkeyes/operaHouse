import { homeContent } from '../../content/home';
import { handleClientNavigation } from '../../utils/navigation';

export function OngoingShowsSection({ onNavigate }) {
  const { ongoingShows } = homeContent;

  return (
    <div id="ongoing-shows" className="shows-stream">
      {ongoingShows.items.map((show) => (
        <section
          key={show.id}
          className={`show-chapter show-chapter--${show.align}`}
          aria-labelledby={`show-title-${show.id}`}
        >
          <div className="show-stage-inner">
            <div className="show-visual-wrap">
              <div className="show-media">
                <img
                  src={show.image.src}
                  alt={show.image.alt}
                  className="show-image"
                />
                <div className="show-media-vignette" aria-hidden="true" />
              </div>
            </div>

            <div className="show-info">
              <h2 id={`show-title-${show.id}`} className="show-title">
                {show.title}
              </h2>
              <p className="show-composer">{show.composer}</p>
              <p className="show-schedule">
                <span>{show.space}</span>
                <span aria-hidden="true">·</span>
                <span>{show.date}</span>
                <span aria-hidden="true">·</span>
                <span>{show.time}</span>
              </p>
              <p className="show-description">{show.description}</p>
              <div className="show-actions">
                <a
                  href={show.href}
                  className="btn-oxblood"
                  onClick={(event) => handleClientNavigation(event, show.href, onNavigate)}
                >
                  {show.actionLabel}
                </a>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
