const interests = [
  'Quantum Computing',
  'Quantum Satellite Networks',
  'Machine Learning',
  'Natural Language Processing',
  'AI-Assisted Research',
  'Applied Mathematics',
];

function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about__layout">
          <div className="about__image-wrap">
            <div className="about__image-frame">
              <img src="/drake_do.png" alt="Thanh Nguyen (Drake) Do" />
            </div>
            <div className="about__edu-card">
              <p className="about__edu-label">Education</p>
              <p className="about__edu-degree">B.S. Computer Science</p>
              <p className="about__edu-minor">Minor in Mathematics</p>
              <p className="about__edu-school">Texas Christian University</p>
              <p className="about__edu-honor">Cum Laude</p>
            </div>
          </div>

          <div className="about__content">
            <p className="section-label">About Me</p>
            <h2 className="section-title">Background &amp; Vision</h2>

            <p className="about__bio">
              I'm a Computer Science graduate from Texas Christian University (TCU), where I
              earned my B.S. <em>Cum Laude</em> with a minor in Mathematics. My academic path
              drew me toward two of the most exciting frontiers in modern computing: Artificial
              Intelligence and Quantum Computing.
            </p>
            <p className="about__bio">
              I've had the opportunity to explore quantum satellite networking as an independent
              researcher, and I continue to build AI tools aimed at making research more
              accessible and efficient. I am now actively applying for PhD programs, eager to
              join a research community where I can pursue these questions with greater depth,
              rigor, and collaboration, and ultimately contribute meaningful work to the field.
            </p>

            <p className="about__interests-label">Research Interests</p>
            <div className="about__tags">
              {interests.map((tag) => (
                <span key={tag} className="about__tag">{tag}</span>
              ))}
            </div>

            <div className="about__links">
              <a href="mailto:thanhnguyen15tcu@gmail.com" className="about__link">Email</a>
              <a href="https://docs.google.com/document/d/1DXIdpZuMdU5DLNBj4DlTB48iqVlbkL_L0kLxEoPZ3tA/edit?usp=sharing" target="_blank" rel="noopener noreferrer" className="about__link">CV / Résumé</a>
              <a href="https://github.com/researchtnd14" target="_blank" rel="noopener noreferrer" className="about__link">GitHub (Research)</a>
              <a href="https://github.com/richardcodes25" target="_blank" rel="noopener noreferrer" className="about__link">GitHub (SWE)</a>
              <a href="https://www.linkedin.com/in/richarddo25/" target="_blank" rel="noopener noreferrer" className="about__link">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
