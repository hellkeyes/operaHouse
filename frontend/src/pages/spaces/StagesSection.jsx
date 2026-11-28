import { spacesContent } from '../../content/spaces';
import { handleClientNavigation } from '../../utils/navigation';

export function StagesSection({ onNavigate }) {
  const { stagesHeading, stages } = spacesContent;

  return (
    <section className="stages-section" aria-labelledby="stages-heading">
      <div className="spaces-container">
        <h2 id="stages-heading" className="stages-section-heading">
          {stagesHeading}
        </h2>
      </div>

      <div className="stages-stream">
        {stages.map((stage) => (
          <article
            key={stage.id}
            id={stage.id}
            className={`stage-row stage-row--${stage.align}`}
            aria-labelledby={`stage-name-${stage.id}`}
          >
            <div className="stage-row-inner">
              <div className="stage-photo-wrap">
                <img
                  src={stage.image.src}
                  alt={stage.image.alt}
                  className="stage-photo"
                />
              </div>

              <div className="stage-copy">
                <h3 id={`stage-name-${stage.id}`} className="stage-name">
                  {stage.name}
                </h3>
                <p className="stage-capacity">{stage.capacity}</p>
                <p className="stage-character">{stage.character}</p>
                <p className="stage-detail">{stage.detail}</p>
                <div className="stage-action">
                  <a
                    href={stage.href}
                    className="link-brass"
                    onClick={(event) => handleClientNavigation(event, stage.href, onNavigate)}
                  >
                    {stage.actionLabel}
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
