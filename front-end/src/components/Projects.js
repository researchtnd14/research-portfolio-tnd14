const projects = [
  {
    id: 1,
    status: 'Ongoing',
    title: 'AI Paper Reading Assistant',
    description:
      'An AI-powered tool designed to help researchers engage more deeply with academic ' +
      'literature. The tool assists with extracting key insights, tracking concepts across ' +
      'multiple papers, and building a connected understanding of a research field, turning ' +
      'dense PDFs into navigable knowledge. [Implementation details to be expanded.]',
    tags: ['AI', 'NLP', 'LLM', 'Research Tool', 'Python'],
    github: null,
    demo: null,
  },
  {
    id: 2,
    status: 'Completed',
    title: 'CineMatch',
    description:
      'A personalized movie recommendation system that learns from a user\'s viewing history ' +
      'and stated preferences to suggest films they\'re likely to enjoy. CineMatch demonstrates ' +
      'applied machine learning through collaborative and content-based filtering to surface ' +
      'meaningful, tailored recommendations. [Technical stack and results to be expanded.]',
    tags: ['Machine Learning', 'Recommender Systems', 'Python', 'Collaborative Filtering'],
    github: null,
    demo: 'https://cinematch-nine-silk.vercel.app/',
  },
];

function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <p className="section-label">Personal Work</p>
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">
          Independent projects built to explore ideas, solve real problems, and sharpen
          engineering skills.
        </p>

        <div className="research__grid">
          {projects.map((p) => (
            <article key={p.id} className="research-card">
              <div className="research-card__header">
                <span className="research-card__year">Solo Project</span>
                <span
                  className={`research-card__status research-card__status--${p.status.toLowerCase()}`}
                >
                  {p.status}
                </span>
              </div>

              <h3 className="research-card__title">{p.title}</h3>
              <p className="research-card__desc">{p.description}</p>

              <div className="research-card__footer">
                <div className="research-card__tags">
                  {p.tags.map((t) => (
                    <span key={t} className="research-card__tag">{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="research-card__link">GitHub</a>
                  )}
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noopener noreferrer" className="research-card__link">Demo →</a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
