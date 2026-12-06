const experiences = [
  {
    id: 1,
    role: 'Independent Researcher',
    pi: 'Dr. Huayue Gu',
    institution: 'Kennesaw State University',
    duration: '4 months · 2024',
    topic: 'Quantum Satellite Network',
    description:
      'Investigated the theoretical foundations and design principles of quantum satellite ' +
      'communication networks. Explored quantum key distribution (QKD) protocols adapted for ' +
      'satellite-to-ground links, global quantum internet topology, and the challenges of ' +
      'maintaining quantum entanglement across atmospheric channels. ' +
      '[Research outcomes and specific contributions — to be expanded.]',
    tags: [
      'Quantum Computing',
      'Satellite Networks',
      'Quantum Key Distribution',
      'Quantum Communication',
    ],
  },
];

function Research() {
  return (
    <section id="research" className="section research">
      <div className="container">
        <p className="section-label">Academic Research</p>
        <h2 className="section-title">Research Experience</h2>
        <p className="section-subtitle">
          Formal research collaborations and independent investigations with faculty mentors.
        </p>

        <div className="res-exp__list">
          {experiences.map((exp) => (
            <div key={exp.id} className="res-exp-item">
              <div className="res-exp-item__side">
                <p className="res-exp-item__role">{exp.role}</p>
                <p className="res-exp-item__pi">{exp.pi}</p>
                <p className="res-exp-item__inst">{exp.institution}</p>
                <p className="res-exp-item__duration">{exp.duration}</p>
              </div>
              <div className="res-exp-item__body">
                <h3 className="res-exp-item__topic">{exp.topic}</h3>
                <p className="res-exp-item__desc">{exp.description}</p>
                <div className="res-exp-item__tags">
                  {exp.tags.map((t) => (
                    <span key={t} className="res-exp-item__tag">{t}</span>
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

export default Research;
