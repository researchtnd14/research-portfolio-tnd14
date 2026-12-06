function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__content container">
        <span className="hero__greeting">Hello, I'm</span>
        <h1 className="hero__name">Thanh Nguyen<br />(Drake) Do</h1>
        <p className="hero__title">
          Computer Science &nbsp;·&nbsp; AI &amp; Quantum Computing
        </p>
        <p className="hero__tagline">
          "Drawn to the quantum frontier of computing —<br />
          and the question of how intelligence can reshape the way we learn."
        </p>
        <div className="hero__affiliation">
          <span>B.S. Computer Science, TCU</span>
          <span className="hero__dot">·</span>
          <span>Cum Laude</span>
          <span className="hero__dot">·</span>
          <span>Aspiring PhD Researcher</span>
        </div>
        <div className="hero__cta-row">
          <a href="#research" className="hero__cta">Research Experience</a>
          <a href="#projects" className="hero__cta hero__cta--ghost">Projects</a>
        </div>
      </div>
      <div className="hero__scroll-hint">
        <span>scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}

export default Hero;
