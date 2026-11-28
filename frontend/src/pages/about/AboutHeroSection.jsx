import { aboutContent } from '../../content/about';

export function AboutHeroSection() {
  const { hero } = aboutContent;

  return (
    <section className="hero-section about-hero-section" aria-label={hero.titleLines.join(' ')}>
      <div className="hero-stage about-hero-stage">
        <img
          src={hero.backdrop.src}
          alt={hero.backdrop.alt}
          className="hero-backdrop"
        />
        <div className="hero-scrim" aria-hidden="true" />

        <div className="hero-title-wrap">
          <h1 className="hero-title about-hero-title">
            {hero.titleLines.map((line) => (
              <span key={line} className="hero-title-line">
                {line}
              </span>
            ))}
          </h1>
        </div>
      </div>

      <div className="hero-folio-band">
        <p className="hero-fact">{hero.fact}</p>
      </div>
    </section>
  );
}
