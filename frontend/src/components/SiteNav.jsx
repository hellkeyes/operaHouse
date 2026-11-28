import { useEffect, useState } from 'react';
import { siteContent } from '../content/site';
import { handleClientNavigation } from '../utils/navigation';

export function SiteNav({ currentPath = '/', onNavigate }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 24);
    };
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  const isSolid = isScrolled || currentPath !== '/';

  return (
    <header className={`site-nav-shell${isSolid ? ' site-nav-shell--solid' : ''}`}>
      <div className="hero-nav-bar">
        <div className="hero-brand">
          <a
            href="/"
            className="hero-brand-mark"
            onClick={(event) => handleClientNavigation(event, '/', onNavigate)}
          >
            {siteContent.brandMark}
          </a>
          <span className="hero-brand-meta">{siteContent.establishedLabel}</span>
        </div>

        <nav className="hero-nav-links" aria-label="Primary">
          {siteContent.navigation.map((item) => {
            const isCurrent = item.path === currentPath;
            return (
              <a
                key={item.path}
                href={item.path}
                aria-current={isCurrent ? 'page' : undefined}
                onClick={(event) => handleClientNavigation(event, item.path, onNavigate)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
