import { showsContent } from '../../content/shows';
import { ShowDetailView } from '../../components/ShowDetailView';
import { handleClientNavigation } from '../../utils/navigation';

export function ShowPage({ showId, onNavigate }) {
  const show = showsContent.items.find((item) => item.id === showId);

  if (!show) {
    const { notFound } = showsContent;
    return (
      <section className="show-not-found" aria-labelledby="show-not-found-heading">
        <div className="show-detail-container">
          <h1 id="show-not-found-heading" className="show-detail-title">
            {notFound.heading}
          </h1>
          <p className="show-venue-note">{notFound.message}</p>
          <div className="show-detail-cta">
            <a
              href={notFound.backHref}
              className="btn-oxblood"
              onClick={(event) =>
                handleClientNavigation(event, notFound.backHref, onNavigate)
              }
            >
              {notFound.backLabel}
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <ShowDetailView
      show={show}
      labels={showsContent.labels}
      onNavigate={onNavigate}
    />
  );
}
