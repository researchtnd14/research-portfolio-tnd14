const interests = [
  'Machine Learning',
  'Natural Language Processing',
  'Human-Computer Interaction',
  'AI Ethics & Fairness',
  'Information Retrieval',
  'Cognitive Systems',
];

function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about__layout">
          <div className="about__image-wrap">
            <div className="about__image-frame">
              {/* Replace the span below with an <img src="..." alt="Your Name" /> */}
              <span>Your Photo</span>
            </div>
          </div>

          <div className="about__content">
            <p className="section-label">About Me</p>
            <h2 className="section-title">Research & Background</h2>

            <p className="about__bio">
              I'm a PhD student in Computer Science at [University Name], working in the [Lab
              Name] under the supervision of Prof. [Advisor Name]. My research sits at the
              intersection of [field] and [field], with a focus on making systems more [quality].
            </p>
            <p className="about__bio">
              Before my PhD, I completed my B.S. in [field] at [University], where I first fell
              in love with research. I'm passionate about work that bridges rigorous theory and
              real-world impact — especially in [domain].
            </p>

            <p className="about__interests-label">Research Interests</p>
            <div className="about__tags">
              {interests.map((tag) => (
                <span key={tag} className="about__tag">{tag}</span>
              ))}
            </div>

            <div className="about__links">
              <a href="mailto:your@email.edu" className="about__link">Email</a>
              <a href="#" className="about__link">CV / Résumé</a>
              <a href="#" className="about__link">Google Scholar</a>
              <a href="#" className="about__link">GitHub</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
