import { spacesContent } from '../../content/spaces';

export function CommitmentsSection() {
  const { history } = spacesContent;

  return (
    <div className="spaces-commitments-section" aria-labelledby="spaces-commitments-heading">
      <div className="spaces-container">
        <h2 id="spaces-commitments-heading" className="spaces-sub-heading">
          {history.commitmentsHeading}
        </h2>
        <div className="commitments-columns">
          {history.commitments.map((item) => (
            <article key={item.title} className="commitment-entry">
              <h3 className="commitment-entry-title">{item.title}</h3>
              <p className="commitment-entry-body">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
