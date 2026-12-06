const projects = [
  {
    id: 1,
    year: '2024',
    status: 'Ongoing',
    title: 'Project Title One',
    description:
      'A brief description of this research project. What problem does it address? What methods or frameworks are involved? What impact could this have on the field?',
    tags: ['Deep Learning', 'NLP', 'Datasets'],
    link: '#',
  },
  {
    id: 2,
    year: '2023',
    status: 'Published',
    title: 'Project Title Two',
    description:
      'This project has been published. Describe the core contribution: a new method, a novel dataset, a surprising empirical finding. What made reviewers excited about this work?',
    tags: ['Transformers', 'Computer Vision'],
    link: '#',
  },
  {
    id: 3,
    year: '2022',
    status: 'Completed',
    title: 'Project Title Three',
    description:
      'An earlier completed project. What was the problem you set out to solve? What did you learn, and how did it shape the direction of your later research?',
    tags: ['Reinforcement Learning', 'Multi-Agent'],
    link: '#',
  },
];

function Research() {
  return (
    <section id="research" className="section research">
      <div className="container">
        <p className="section-label">Selected Work</p>
        <h2 className="section-title">Research Projects</h2>
        <p className="section-subtitle">
          A selection of projects spanning machine learning, human-computer interaction, and beyond.
        </p>

        <div className="research__grid">
          {projects.map((p) => (
            <article key={p.id} className="research-card">
              <div className="research-card__header">
                <span className="research-card__year">{p.year}</span>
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
                <a href={p.link} className="research-card__link">Learn more →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Research;
