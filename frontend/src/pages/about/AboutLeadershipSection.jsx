import { aboutContent } from '../../content/about';

export function AboutLeadershipSection() {
  const { leadership } = aboutContent;

  return (
    <section className="about-leadership-section" aria-labelledby="about-leadership-heading">
      <div className="about-container">
        <div className="about-leadership-grid">
          <h2 id="about-leadership-heading" className="about-leadership-label">
            {leadership.heading}
          </h2>

          <div className="about-leadership-details">
            <h3 className="about-leadership-name">{leadership.name}</h3>
            <p className="about-leadership-role">{leadership.role}</p>
            <p className="about-prose">{leadership.bio}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
