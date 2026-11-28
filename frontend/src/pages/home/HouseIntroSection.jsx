import { homeContent } from '../../content/home';
import { handleClientNavigation } from '../../utils/navigation';

export function HouseIntroSection({ onNavigate }) {
  const { houseNote } = homeContent;

  return (
    <section className="house-intro-section" aria-labelledby="house-intro-heading">
      <div className="house-intro-grid">
        <div className="house-intro-copy">
          <h2 id="house-intro-heading" className="house-intro-heading">
            {houseNote.heading}
          </h2>

          <div className="house-intro-body">
            {houseNote.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <p className="house-intro-invitation">{houseNote.invitation}</p>

          <div className="house-intro-actions">
            <a href={houseNote.actions.primary.href} className="link-brass">
              {houseNote.actions.primary.label}
            </a>
            <a
              href={houseNote.actions.secondary.href}
              className="link-quiet"
              onClick={(event) =>
                handleClientNavigation(event, houseNote.actions.secondary.href, onNavigate)
              }
            >
              {houseNote.actions.secondary.label}
            </a>
          </div>
        </div>

        <div className="house-arch-column">
          <div className="house-arch-frame">
            <img
              src={houseNote.archImage.src}
              alt={houseNote.archImage.alt}
            />
            <div className="house-arch-fade" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
