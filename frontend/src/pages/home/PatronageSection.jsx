import { homeContent } from '../../content/home';
import { handleClientNavigation } from '../../utils/navigation';

export function PatronageSection({ onNavigate }) {
  const { patronage } = homeContent;

  return (
    <section
      id="support"
      className="patronage-section"
      aria-labelledby="patronage-heading"
    >
      <div className="patronage-grid">
        <div className="patronage-media">
          <img
            src={patronage.image.src}
            alt={patronage.image.alt}
            className="patronage-image"
          />
        </div>

        <div className="patronage-copy">
          <h2 id="patronage-heading" className="patronage-heading">
            {patronage.heading}
          </h2>

          <div className="patronage-body">
            {patronage.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <p className="patronage-note">{patronage.note}</p>

          <div className="patronage-actions">
            <a
              href={patronage.action.href}
              className="btn-night"
              onClick={(event) =>
                handleClientNavigation(event, patronage.action.href, onNavigate)
              }
            >
              {patronage.action.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
