import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function ExperienceAndEducation() {
  const { experience, education } = portfolioData;

  return (
    <section id="experience" className="section section--bordered">
      <div className="container">
        <div className="section-header" data-reveal>
          <span className="eyebrow">{experience.eyebrow}</span>
          <h2 className="section-title">{experience.headline}</h2>
          <p className="section-lead">{experience.description}</p>
        </div>

        <div className="journey-layout">
          <div className="timeline" aria-label="Development Experience Timeline">
            {experience.tracks.map((track) => (
              <article className="timeline-card" key={track.id} data-reveal>
                <span className="timeline-kicker">{track.index}</span>
                <h3 className="timeline-title">{track.title}</h3>
                <p className="timeline-focus">{track.focus}</p>
                <ul className="timeline-points">
                  {track.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <ul className="project-tags" aria-label={`${track.title} technologies`}>
                  {track.tags.map((tag) => (
                    <li className="project-tag" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <aside id="education" className="education-card" aria-label="Education" data-reveal>
            <span className="education-badge">
              <GraduationCap size={15} aria-hidden="true" />
              <span>{education.eyebrow}</span>
            </span>
            <h3 className="education-degree">{education.degree}</h3>
            <p className="education-school">{education.institution}</p>
            <p className="education-status">{education.status}</p>
            <div className="education-divider" aria-hidden="true" />
            <p className="education-note">{education.note}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
