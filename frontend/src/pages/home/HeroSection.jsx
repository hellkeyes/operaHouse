import { homeContent } from '../../content/home';

export function HeroSection() {
  const { hero } = homeContent;

  return (
    <section className="hero-section" aria-label={hero.titleLines.join(' ')}>
      <div className="hero-stage">
        <img
          src={hero.backdrop.src}
          alt={hero.backdrop.alt}
          className="hero-backdrop"
        />
        <div className="hero-scrim" aria-hidden="true" />

        <div className="hero-title-wrap">
          <h1 className="hero-title">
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
        <a href={hero.primaryAction.href} className="btn-oxblood">
          {hero.primaryAction.label}
        </a>
      </div>
    </section>
  );
}
