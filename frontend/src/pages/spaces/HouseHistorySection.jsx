import { spacesContent } from '../../content/spaces';

export function HouseHistorySection() {
  const { history } = spacesContent;

  return (
    <section className="spaces-history-section" aria-labelledby="spaces-history-heading">
      <div className="spaces-container">
        <div className="spaces-history-grid">
          <div className="spaces-history-main">
            <h1 id="spaces-history-heading" className="spaces-page-heading">
              {history.heading}
            </h1>
            <p className="spaces-history-lead">{history.lead}</p>
          </div>

          <aside className="spaces-marginalia" aria-label="House records">
            {history.marginalia.map((entry) => (
              <div key={entry.label} className="marginalia-item">
                <span className="marginalia-label">{entry.label}</span>
                <p className="marginalia-value">{entry.value}</p>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
