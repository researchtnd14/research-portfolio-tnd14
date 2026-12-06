import { useState } from 'react';

const experiences = [
  {
    id: 2,
    role: 'Independent Researcher',
    pi: 'Dr. Huayue Gu',
    institution: 'Kennesaw State University',
    duration: '4 months · 2026',
    topic: 'Quantum Satellite Network',
    description:
      'Investigated the theoretical foundations and design principles of quantum satellite ' +
      'communication networks. Explored quantum key distribution (QKD) protocols adapted for ' +
      'satellite-to-ground links, global quantum internet topology, and the challenges of ' +
      'maintaining quantum entanglement across atmospheric channels. ' +
      '[Research outcomes and specific contributions to be expanded.]',
    tags: [
      'Quantum Computing',
      'Satellite Networks',
      'Quantum Key Distribution',
      'Quantum Communication',
    ],
    poster: null,
  },
  {
    id: 1,
    role: 'Undergraduate Researcher',
    pi: 'Dr. Christina Robinson',
    institution: 'UNT Health Science Center · Texas Christian University',
    duration: '8 months · 2025',
    symposium: 'TCU Student Research Symposium',
    award: 'Best Poster and Presentation',
    topic: 'Research Data Collection Platform for Health Tracking',
    description:
      'As an undergraduate researcher, I contributed to a faculty-led behavioral health study ' +
      'under Dr. Christina Robinson (UNT Health Science Center), investigating how daily habits ' +
      'influence health outcomes. My core contribution was designing and implementing the mobile ' +
      'data collection platform that made the study\'s structured data gathering possible.\n\n' +
      'Working in a team of six, I built a cross-platform mobile application in React Native ' +
      'that participants used to log health goals, record daily behaviors, and schedule check-ins, ' +
      'providing the research team with consistent, reliable data throughout the study period. ' +
      'I designed a hybrid storage architecture combining PostgreSQL for participant metadata and ' +
      'MongoDB for flexible health records, chosen to reflect the varied nature of behavioral data ' +
      'while maintaining relational integrity across the dataset.\n\n' +
      'To preserve reproducibility across the study\'s timeline, I containerized all services ' +
      'using Docker and implemented automated testing and continuous deployment through GitHub ' +
      'Actions. The work was presented as a poster at the TCU Student Research Symposium 2025.',
    tags: [
      'React Native',
      'Spring Boot',
      'PostgreSQL',
      'MongoDB',
      'Docker',
      'GitHub Actions',
      'Figma',
    ],
    poster: '/Poster.jpeg',
  },
];

function PosterModal({ src, title, onClose }) {
  return (
    <div className="poster-overlay" onClick={onClose}>
      <div className="poster-modal" onClick={(e) => e.stopPropagation()}>
        <div className="poster-modal__header">
          <span className="poster-modal__title">{title}</span>
          <button className="poster-modal__close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="poster-modal__body">
          <img src={src} alt={title} className="poster-modal__img" />
        </div>
      </div>
    </div>
  );
}

function Research() {
  const [activePoster, setActivePoster] = useState(null);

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
                <p className="res-exp-item__pi"><span className="res-exp-item__advisor-label">Advisor:</span> {exp.pi}</p>
                <p className="res-exp-item__inst">{exp.institution}</p>
                <p className="res-exp-item__duration">{exp.duration}</p>
                {exp.symposium && (
                  <p className="res-exp-item__symposium">{exp.symposium}</p>
                )}
                {exp.award && (
                  <p className="res-exp-item__award">
                    <span className="res-exp-item__award-label">Award:</span> {exp.award}
                  </p>
                )}
                {exp.poster && (
                  <button
                    className="res-exp-item__poster-btn"
                    onClick={() => setActivePoster(exp)}
                  >
                    View Poster
                  </button>
                )}
              </div>
              <div className="res-exp-item__body">
                <h3 className="res-exp-item__topic">{exp.topic}</h3>
                {exp.description.split('\n\n').map((para, i) => (
                  <p key={i} className="res-exp-item__desc">{para}</p>
                ))}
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

      {activePoster && (
        <PosterModal
          src={activePoster.poster}
          title={activePoster.topic}
          onClose={() => setActivePoster(null)}
        />
      )}
    </section>
  );
}

export default Research;
