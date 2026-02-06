import { useRef } from "react";
import mePic from "../photos/me-pic.jpeg";
import offerviaImg from "../photos/offervia-page.png";
import nutriflowImg from "../photos/nutriflow.png";
import trustedhealthImg from "../photos/trustedhealth.png";
import "./portfolio.css";

export default function Portfolio({ onReveal }) {
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="portfolio">
      {/* Navbar — clean and professional */}
      <nav className="portfolio-nav">
        <h1 className="portfolio-nav-logo">Alejandro Perez</h1>
        <ul className="portfolio-nav-links">
          <li onClick={() => scrollTo(aboutRef)} className="portfolio-nav-link">About</li>
          <li onClick={() => scrollTo(projectsRef)} className="portfolio-nav-link">Projects</li>
          <li onClick={() => scrollTo(contactRef)} className="portfolio-nav-link">Contact</li>
        </ul>
      </nav>

      {/* Hero — strong first impression */}
      <section className="portfolio-hero">
        <p className="portfolio-hero-tag">Developer & Designer</p>
        <h2 className="portfolio-hero-title">
          I build thoughtful digital experiences
        </h2>
        <p className="portfolio-hero-desc">
          Focused on clean interfaces, meaningful interaction, and bringing ideas to life with modern tools.
        </p>
        <a href="#" className="portfolio-hero-cta">Download Resume</a>
      </section>

      {/* About — with profile photo */}
      <section ref={aboutRef} className="portfolio-section portfolio-about">
        <h3 className="portfolio-section-title">About Me</h3>
        <div className="portfolio-about-inner">
          <div className="portfolio-about-photo-wrap">
            <img src={mePic} alt="Alejandro Perez" className="portfolio-about-photo" />
          </div>
          <div className="portfolio-about-text">
            <p className="portfolio-about-lead">
              I’m a developer focused on crafting clean, intuitive interfaces and interactive experiences.
            </p>
            <p className="portfolio-about-body">
              I enjoy working with modern tools like React and Tailwind to bring ideas to life — from prototypes to polished products. When I’m not coding, I’m usually exploring new design inspiration or planning the next side project.
            </p>
          </div>
        </div>
      </section>

      {/* Featured project — the “trap door” to the Valentine experience */}
      <section ref={projectsRef} className="portfolio-section portfolio-featured">
        <h3 className="portfolio-section-title">Featured Project</h3>
        <div className="portfolio-featured-card">
          <div className="portfolio-featured-visual">
            <img src={offerviaImg} alt="OfferVia project" className="portfolio-featured-img" />
          </div>
          <div className="portfolio-featured-content">
            <h4 className="portfolio-featured-name">Interactive Web Experience</h4>
            <p className="portfolio-featured-desc">
              An experimental project exploring interaction, animation, and user engagement. Click below to see it in action.
            </p>
            <button onClick={onReveal} className="portfolio-featured-btn">
              View Project
            </button>
          </div>
        </div>
      </section>

      {/* Recent work grid */}
      <section className="portfolio-section portfolio-work">
        <h3 className="portfolio-section-title">Recent Work</h3>
        <div className="portfolio-work-grid">
          <article className="portfolio-work-card">
            <div className="portfolio-work-img-wrap">
              <img src={nutriflowImg} alt="NutriFlow" className="portfolio-work-img" />
            </div>
            <div className="portfolio-work-card-content">
              <h4 className="portfolio-work-card-title">NutriFlow</h4>
              <p className="portfolio-work-card-desc">Nutrition tracking and meal planning app with a clean, modern interface.</p>
            </div>
          </article>
          <article className="portfolio-work-card">
            <div className="portfolio-work-img-wrap">
              <img src={trustedhealthImg} alt="Trusted Health" className="portfolio-work-img" />
            </div>
            <div className="portfolio-work-card-content">
              <h4 className="portfolio-work-card-title">Trusted Health</h4>
              <p className="portfolio-work-card-desc">Healthcare platform focused on clarity and trust for patients.</p>
            </div>
          </article>
        </div>
      </section>

      {/* Contact */}
      <section ref={contactRef} className="portfolio-section portfolio-contact">
        <h3 className="portfolio-section-title">Contact</h3>
        <p className="portfolio-contact-text">
          Interested in working together or just saying hi? I’d love to hear from you.
          <br></br>
          <br></br>
          <a href="mailto:alexperezr456@gmail.com">alexperezr456@gmail.com</a>
        </p>
      </section>

      <footer className="portfolio-footer">
        <p>© 2026 Alejandro Perez</p>
      </footer>
    </div>
  );
}
