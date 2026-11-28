import { aboutContent } from '../../content/about';

export function AboutFoundingSection() {
  const { founding } = aboutContent;

  return (
    <section className="about-founding-section" aria-label={founding.ariaLabel}>
      <div className="about-container">
        <div className="about-founding-full">
          {founding.paragraphs.map((paragraph) => (
            <p key={paragraph} className="about-prose about-founding-prose">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
