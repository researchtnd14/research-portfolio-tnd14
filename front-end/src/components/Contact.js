function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact__inner">
          <p className="section-label">Let's Connect</p>
          <h2 className="contact__title">Get In Touch</h2>
          <span className="contact__ornament">— ❧ —</span>
          <p className="contact__text">
            I'm always open to research collaborations, conversations about interesting
            problems, or simply connecting over shared curiosities. Feel free to reach out —
            I read every message.
          </p>
          <a href="mailto:your@email.edu" className="contact__email">
            your@email.edu
          </a>
          <div className="contact__social">
            <a href="#" className="contact__social-link">Google Scholar</a>
            <span className="contact__sep">·</span>
            <a href="#" className="contact__social-link">GitHub</a>
            <span className="contact__sep">·</span>
            <a href="#" className="contact__social-link">LinkedIn</a>
            <span className="contact__sep">·</span>
            <a href="#" className="contact__social-link">Twitter / X</a>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="container">
          <div className="footer__inner">
            <span>© 2024 Your Name</span>
            <span>Built with care &nbsp;·&nbsp; React</span>
          </div>
        </div>
      </footer>
    </section>
  );
}

export default Contact;
