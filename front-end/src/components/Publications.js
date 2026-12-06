const publications = [
  {
    year: '2024',
    title: 'Publication Title: A Study of Something Interesting in Your Domain',
    authors: 'Your Name, Collaborator One, Prof. Advisor Name',
    venue: 'Conference or Journal Name (ABBR \'24)',
    type: 'Conference',
    links: { Paper: '#', Code: '#' },
  },
  {
    year: '2023',
    title: 'Another Publication: Investigating the Nature of Things at Scale',
    authors: 'Your Name, Collaborator Two',
    venue: 'Workshop on Related Topics @ Major Conference',
    type: 'Workshop',
    links: { Paper: '#', Poster: '#' },
  },
  {
    year: '2022',
    title: 'Earlier Work: A Preliminary Study with Surprising Findings',
    authors: 'Collaborator One, Your Name, Prof. Advisor Name',
    venue: 'Journal of Research Area, Vol. XX',
    type: 'Journal',
    links: { Paper: '#' },
  },
];

function Publications() {
  return (
    <section id="publications" className="section publications">
      <div className="container">
        <p className="section-label">Academic Work</p>
        <h2 className="section-title">Publications</h2>
        <p className="section-subtitle">
          Peer-reviewed papers, workshop contributions, and technical reports.
        </p>

        <div className="pubs__list">
          {publications.map((pub, i) => (
            <div key={i} className="pub-item">
              <div className="pub-item__year">{pub.year}</div>
              <div className="pub-item__body">
                <h3 className="pub-item__title">{pub.title}</h3>
                <p className="pub-item__authors">{pub.authors}</p>
                <p className="pub-item__venue">
                  <span
                    className={`pub-item__type pub-item__type--${pub.type.toLowerCase()}`}
                  >
                    {pub.type}
                  </span>
                  {pub.venue}
                </p>
                <div className="pub-item__links">
                  {Object.entries(pub.links).map(([label, href]) => (
                    <a key={label} href={href} className="pub-item__link">
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Publications;
