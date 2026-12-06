import { portfolioData } from '../data/portfolioData';

export function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="section section--bordered">
      <div className="container">
        <div className="section-header" data-reveal>
          <span className="eyebrow">{about.eyebrow}</span>
          <h2 className="section-title">{about.headline}</h2>
        </div>

        <div className="about-grid">
          <div className="about-prose" data-reveal>
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <aside className="about-facts-card" aria-label="Academic and Profile Summary" data-reveal>
            <dl className="facts-list">
              {about.highlights.map((item) => (
                <div className="fact-row" key={item.label}>
                  <dt className="fact-label">{item.label}</dt>
                  <dd className="fact-value">{item.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
