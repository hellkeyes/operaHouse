import { aboutContent } from '../../content/about';
import { handleClientNavigation } from '../../utils/navigation';

export function AboutPillarsSection({ onNavigate }) {
  const { pillarsHeading, pillars } = aboutContent;

  return (
    <section className="about-pillars-section" aria-labelledby="about-pillars-heading">
      <div className="about-container">
        <h2 id="about-pillars-heading" className="about-pillars-heading">
          {pillarsHeading}
        </h2>

        <div className="about-pillars-grid">
          {pillars.map((item) => (
            <article key={item.title} className="about-pillar-item">
              <h3 className="about-pillar-title">{item.title}</h3>
              <p className="about-pillar-body">{item.body}</p>
              {item.action && (
                <div className="about-pillar-action">
                  <a
                    href={item.action.href}
                    className="link-brass"
                    onClick={(event) =>
                      handleClientNavigation(event, item.action.href, onNavigate)
                    }
                  >
                    {item.action.label}
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
