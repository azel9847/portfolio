import { useEffect, useState } from 'react';
import { ExternalLink, FolderGit2, Images } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import {
  BrowserMockup,
  MobileAppShowcase,
  ScreenshotLightbox,
} from './ProjectShowcaseMedia';

export function Projects() {
  const { projects } = portfolioData;
  const [nutrileafIndex, setNutrileafIndex] = useState(0);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightbox(null);
      } else if (lightbox.project.kind === 'mobile') {
        const len = lightbox.project.screenshots.length;
        if (event.key === 'ArrowRight') {
          setLightbox((prev) =>
            prev ? { ...prev, index: (prev.index + 1) % len } : null
          );
        } else if (event.key === 'ArrowLeft') {
          setLightbox((prev) =>
            prev ? { ...prev, index: (prev.index - 1 + len) % len } : null
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox]);

  return (
    <section id="projects" className="section section--bordered">
      <div className="container">
        <div className="section-header" data-reveal>
          <span className="eyebrow">{projects.eyebrow}</span>
          <h2 className="section-title">{projects.headline}</h2>
          <p className="section-lead">{projects.description}</p>
        </div>

        <div className="projects-list">
          {projects.items.map((project, index) => {
            const isReversed = index % 2 === 1;
            const isMobileApp = project.kind === 'mobile';

            return (
              <article
                key={project.id}
                className={`project-card${isReversed ? ' project-card--reversed' : ''}${
                  isMobileApp ? ' project-card--mobile' : ''
                }`}
                data-reveal
              >
                <div className="project-media-column">
                  {isMobileApp ? (
                    <MobileAppShowcase
                      project={project}
                      activeIndex={nutrileafIndex}
                      onSelectIndex={setNutrileafIndex}
                      onOpenLightbox={(screenIdx) =>
                        setLightbox({ project, index: screenIdx })
                      }
                    />
                  ) : (
                    <BrowserMockup
                      project={project}
                      onExpand={() => setLightbox({ project, index: 0 })}
                    />
                  )}
                </div>

                <div className="project-body">
                  <div className="project-topline">
                    <span className="project-number">{project.number}</span>
                    <span className="project-category">{project.category}</span>
                  </div>

                  <div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                  </div>

                  <p className="project-description">{project.description}</p>

                  <ul className="project-highlights">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <ul className="project-tags" aria-label={`${project.title} technologies`}>
                    {project.tags.map((tag) => (
                      <li className="project-tag" key={tag}>
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="project-actions">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                      >
                        <ExternalLink size={16} aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {isMobileApp && (
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() =>
                          setLightbox({ project, index: nutrileafIndex })
                        }
                      >
                        <Images size={16} aria-hidden="true" />
                        <span>View App Screenshots</span>
                      </button>
                    )}

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary"
                      >
                        <FolderGit2 size={16} aria-hidden="true" />
                        <span>GitHub Repository</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ScreenshotLightbox
        lightbox={lightbox}
        onClose={() => setLightbox(null)}
        onSelectIndex={(nextIndex) => {
          setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null));
          if (lightbox?.project.id === 'nutrileaf') {
            setNutrileafIndex(nextIndex);
          }
        }}
      />
    </section>
  );
}
