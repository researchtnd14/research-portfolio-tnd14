/* ----------------------------------------------------------------
   PUBLICATIONS — restore this block when papers are ready to list.
   Uncomment <PublicationsList /> in the return below and remove
   <PublicationsPlaceholder />.
   ----------------------------------------------------------------

const publications = [
  {
    year: 'TBD',
    title: 'Publication Title: Add Your Paper Here',
    authors: 'Thanh Nguyen (Drake) Do, Co-author Name, Dr. Huayue Gu',
    venue: 'Conference or Journal Name',
    type: 'Conference',
    links: { Paper: '#' },
  },
];

function PublicationsList() {
  return (
    <div className="pubs__list">
      {publications.map((pub, i) => (
        <div key={i} className="pub-item">
          <div className="pub-item__year">{pub.year}</div>
          <div className="pub-item__body">
            <h3 className="pub-item__title">{pub.title}</h3>
            <p className="pub-item__authors">{pub.authors}</p>
            <p className="pub-item__venue">
              <span className={`pub-item__type pub-item__type--${pub.type.toLowerCase()}`}>
                {pub.type}
              </span>
              {pub.venue}
            </p>
            <div className="pub-item__links">
              {Object.entries(pub.links).map(([label, href]) => (
                <a key={label} href={href} className="pub-item__link">{label}</a>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
---------------------------------------------------------------- */

function PublicationsPlaceholder() {
  return (
    <div className="pubs-placeholder">
      <div className="pubs-placeholder__inner">
        <span className="pubs-placeholder__icon">❧</span>
        <h3 className="pubs-placeholder__heading">Research in Progress</h3>
        <p className="pubs-placeholder__text">
          I am currently engaged in active research and development. Publications and
          technical contributions are underway and will be listed here as they come to
          completion. Thank you for your patience.
        </p>
        <span className="pubs-placeholder__status">
          <span className="pubs-placeholder__dot" />
          Ongoing
        </span>
      </div>
    </div>
  );
}

function Publications() {
  return (
    <section id="publications" className="section publications">
      <div className="container">
        <p className="section-label">Academic Work</p>
        <h2 className="section-title">Publications</h2>
        <p className="section-subtitle">
          Peer-reviewed papers, workshop contributions, and technical reports.
        </p>

        {/* Swap with <PublicationsList /> when papers are ready */}
        <PublicationsPlaceholder />
      </div>
    </section>
  );
}

export default Publications;
