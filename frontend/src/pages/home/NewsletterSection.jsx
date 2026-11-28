import { useState } from 'react';
import { homeContent } from '../../content/home';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterSection() {
  const { newsletter } = homeContent;
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus('error');
      return;
    }
    setStatus('submitted');
    setEmail('');
  };

  return (
    <section
      id="newsletter"
      className="newsletter-section"
      aria-labelledby="newsletter-heading"
    >
      <div className="newsletter-grid">
        <div className="newsletter-main">
          <div className="newsletter-copy">
            <h2 id="newsletter-heading" className="newsletter-heading">
              {newsletter.heading}
            </h2>
            <p className="newsletter-description">{newsletter.description}</p>
          </div>

          <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="newsletter-email" className="newsletter-label">
              {newsletter.emailLabel}
            </label>

            <div className="newsletter-controls">
              <input
                id="newsletter-email"
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder={newsletter.emailPlaceholder}
                aria-invalid={status === 'error'}
                aria-describedby={status !== 'idle' ? 'newsletter-feedback' : undefined}
                className="newsletter-input"
              />
              <button type="submit" className="btn-oxblood newsletter-submit">
                {newsletter.submitLabel}
              </button>
            </div>

            {status === 'error' && (
              <p
                id="newsletter-feedback"
                className="newsletter-feedback newsletter-feedback--error"
                role="alert"
              >
                {newsletter.invalidMessage}
              </p>
            )}

            {status === 'submitted' && (
              <p
                id="newsletter-feedback"
                className="newsletter-feedback newsletter-feedback--success"
                role="status"
              >
                {newsletter.successMessage}
              </p>
            )}
          </form>
        </div>

        <div className="newsletter-media">
          <img
            src={newsletter.image.src}
            alt={newsletter.image.alt}
            className="newsletter-image"
          />
        </div>
      </div>
    </section>
  );
}
