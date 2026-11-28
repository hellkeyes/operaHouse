import { footerContent } from '../content/footer';
import { handleClientNavigation } from '../utils/navigation';

export function SiteFooter({ onNavigate }) {
  return (
    <footer className="site-footer" aria-label={footerContent.houseName}>
      <div className="site-footer-inner">
        <div className="site-footer-grid">
          <div className="site-footer-brand">
            <a
              href="/"
              className="site-footer-mark"
              onClick={(event) => handleClientNavigation(event, '/', onNavigate)}
            >
              {footerContent.brandMark}
            </a>
            <p className="site-footer-house">{footerContent.houseName}</p>
            <p className="site-footer-summary">{footerContent.houseSummary}</p>
          </div>

          {footerContent.columns.map((column) => (
            <div key={column.heading} className="site-footer-col">
              <h2 className="site-footer-heading">{column.heading}</h2>
              <ul className="site-footer-links">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(event) =>
                        handleClientNavigation(event, link.href, onNavigate)
                      }
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="site-footer-col">
            <h2 className="site-footer-heading">{footerContent.recordsHeading}</h2>
            <ul className="site-footer-records">
              {footerContent.records.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-footer-colophon">
          <span className="site-footer-legal">{footerContent.colophonLeft}</span>
          <div className="site-footer-motto-wrap">
            <span className="site-footer-motto">{footerContent.motto}</span>
            <span className="site-footer-season">{footerContent.mottoTranslation}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
