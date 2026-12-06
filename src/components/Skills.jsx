import { portfolioData } from '../data/portfolioData';

export function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="section section--bordered">
      <div className="container">
        <div className="section-header" data-reveal>
          <span className="eyebrow">{skills.eyebrow}</span>
          <h2 className="section-title">{skills.headline}</h2>
          <p className="section-lead">{skills.description}</p>
        </div>

        <div className="skills-grid">
          {skills.categories.map((category) => (
            <article className="skill-card" key={category.id} data-reveal>
              <div className="skill-card-top">
                <h3 className="skill-title">{category.title}</h3>
                <span className="skill-index" aria-hidden="true">
                  {category.index}
                </span>
              </div>
              <p className="skill-subtitle">{category.subtitle}</p>
              <ul className="skill-pills">
                {category.items.map((item) => (
                  <li className="skill-pill" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
