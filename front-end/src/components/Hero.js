function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__content container">
        <span className="hero__greeting">Hello, I'm</span>
        <h1 className="hero__name">Your Name</h1>
        <p className="hero__title">Graduate Researcher &nbsp;·&nbsp; Computer Science</p>
        <p className="hero__tagline">
          "Exploring the curious edges of <em>knowledge</em> —<br />
          where questions outlive their answers."
        </p>
        <div className="hero__affiliation">
          <span>PhD Student @ University Name</span>
          <span className="hero__dot">·</span>
          <span>Advised by Prof. Name</span>
        </div>
        <a href="#research" className="hero__cta">View My Research</a>
      </div>
      <div className="hero__scroll-hint">
        <span>scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}

export default Hero;
