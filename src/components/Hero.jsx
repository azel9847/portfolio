import { ArrowRight, Download, Github, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Hero() {
  const { hero, contact } = portfolioData;

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-content" data-reveal>
          <div className="availability-pill">
            <span className="availability-dot" aria-hidden="true" />
            <span>{hero.availabilityLabel}</span>
          </div>

          <h1 className="hero-heading">{hero.heading}</h1>
          <p className="hero-subheading">{hero.supportingHeadline}</p>
          <p className="hero-intro">{hero.introduction}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>Explore My Work</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>

            <a
              href={hero.resumeFile}
              download={hero.resumeDownloadName}
              className="btn btn-secondary"
            >
              <Download size={17} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero-meta-links">
            <a
              href={`mailto:${contact.email}`}
              className="hero-meta-item"
            >
              <Mail size={16} aria-hidden="true" />
              <span>{contact.email}</span>
            </a>
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-meta-item"
            >
              <Github size={16} aria-hidden="true" />
              <span>{contact.githubHandle}</span>
            </a>
          </div>
        </div>

        <div className="hero-visual" data-reveal>
          <div className="portrait-stage">
            <div className="portrait-backdrop-shape" aria-hidden="true" />
            <div className="portrait-outline-arc" aria-hidden="true" />
            <div className="portrait-frame">
              <img
                src={hero.portraitSrc}
                alt={hero.portraitAlt}
                className="portrait-img"
                width="440"
                height="517"
              />
            </div>
            <div className="portrait-caption-tag">
              <span>BS Computer Science · 4th Year</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
