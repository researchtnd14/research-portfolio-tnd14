function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact__inner">
          <p className="section-label">Let's Connect</p>
          <h2 className="contact__title">Get In Touch</h2>
          <span className="contact__ornament">— ❧ —</span>
          <p className="contact__text">
            I'm open to research collaborations, PhD program inquiries, and conversations
            about quantum computing, AI, or anything at the frontier. Feel free to reach out —
            I read every message.
          </p>
          <a href="mailto:thanhnguyen15tcu@gmail.com" className="contact__email">
            thanhnguyen15tcu@gmail.com
          </a>
          <div className="contact__social">
            <a href="https://github.com/richardcodes25" target="_blank" rel="noopener noreferrer" className="contact__social-link">GitHub (Research)</a>
            <span className="contact__sep">·</span>
            <a href="https://github.com/researchtnd14" target="_blank" rel="noopener noreferrer" className="contact__social-link">GitHub (SWE)</a>
            <span className="contact__sep">·</span>
            <a href="https://www.linkedin.com/in/richarddo25/" target="_blank" rel="noopener noreferrer" className="contact__social-link">LinkedIn</a>
            <span className="contact__sep">·</span>
            <a href="https://docs.google.com/document/d/1DXIdpZuMdU5DLNBj4DlTB48iqVlbkL_L0kLxEoPZ3tA/edit?usp=sharing" target="_blank" rel="noopener noreferrer" className="contact__social-link">CV / Résumé</a>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="container">
          <div className="footer__inner">
            <span>© 2024 Thanh Nguyen (Drake) Do</span>
            <span>Research Portfolio &nbsp;·&nbsp; Built with React</span>
          </div>
        </div>
      </footer>
    </section>
  );
}

export default Contact;
