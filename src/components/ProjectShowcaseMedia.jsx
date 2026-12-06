import { useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Lock,
  Maximize2,
  Smartphone,
  X,
} from 'lucide-react';

export function BrowserMockup({ project, onExpand }) {
  return (
    <div className="browser-mockup">
      <div className="browser-chrome">
        <div className="browser-dots" aria-hidden="true">
          <span className="browser-dot browser-dot--espresso" />
          <span className="browser-dot browser-dot--charcoal" />
          <span className="browser-dot browser-dot--ivory" />
        </div>

        <div className="browser-address" title={project.liveUrl}>
          <Lock size={12} aria-hidden="true" />
          <span className="browser-address-text">{project.displayHost}</span>
        </div>

        <div className="browser-chrome-actions">
          <button
            type="button"
            className="browser-icon-btn"
            aria-label={`Enlarge ${project.title} screenshot`}
            title="Enlarge screenshot"
            onClick={onExpand}
          >
            <Maximize2 size={14} />
          </button>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="browser-icon-btn"
              aria-label={`Open ${project.title} live website in new tab`}
              title="Open live website"
            >
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>

      <button
        type="button"
        className="browser-viewport-btn"
        onClick={onExpand}
        aria-label={`View larger screenshot of ${project.title}`}
      >
        <img
          src={project.screenshot}
          alt={project.screenshotAlt}
          className="browser-screenshot"
          loading="lazy"
        />
        <span className="preview-hover-chip">
          <Maximize2 size={13} aria-hidden="true" />
          <span>Expand Preview</span>
        </span>
      </button>
    </div>
  );
}

export function MobileAppShowcase({
  project,
  activeIndex,
  onSelectIndex,
  onOpenLightbox,
}) {
  const stripRef = useRef(null);
  const screens = project.screenshots || [];
  const activeScreen = screens[activeIndex] || screens[0];

  const handleStep = (direction) => {
    if (!screens.length) return;
    const next = (activeIndex + direction + screens.length) % screens.length;
    onSelectIndex(next);

    const stripEl = stripRef.current;
    const targetBtn = stripEl?.querySelector(`[data-screen-index="${next}"]`);
    if (targetBtn) {
      targetBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  if (!activeScreen) return null;

  return (
    <div className="mobile-showcase">
      <div className="mobile-stage">
        <div className="mobile-halo" aria-hidden="true" />

        <div className="mobile-stage-header">
          <span className="mobile-stage-pill">
            <Smartphone size={13} aria-hidden="true" />
            <span>Flutter Mobile UI</span>
          </span>
          <span className="mobile-counter">
            {String(activeIndex + 1).padStart(2, '0')} / {String(screens.length).padStart(2, '0')}
          </span>
        </div>

        <div className="mobile-device-row">
          <button
            type="button"
            className="carousel-arrow"
            aria-label="Previous NutriLeaf screenshot"
            onClick={() => handleStep(-1)}
          >
            <ChevronLeft size={18} />
          </button>

          <button
            type="button"
            className="phone-mockup-btn"
            onClick={() => onOpenLightbox(activeIndex)}
            aria-label={`Enlarge ${activeScreen.title} screenshot`}
          >
            <div className="phone-frame">
              <div className="phone-notch" aria-hidden="true" />
              <div className="phone-screen">
                <img
                  src={activeScreen.src}
                  alt={`NutriLeaf — ${activeScreen.title}`}
                  className="phone-screen-img"
                  loading="lazy"
                />
              </div>
              <div className="phone-home-bar" aria-hidden="true" />
            </div>
            <span className="preview-hover-chip preview-hover-chip--phone">
              <Maximize2 size={13} aria-hidden="true" />
              <span>Tap to Enlarge</span>
            </span>
          </button>

          <button
            type="button"
            className="carousel-arrow"
            aria-label="Next NutriLeaf screenshot"
            onClick={() => handleStep(1)}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="mobile-active-meta">
          <p className="mobile-active-title">{activeScreen.title}</p>
          <p className="mobile-active-caption">{activeScreen.caption}</p>
        </div>
      </div>

      <div
        ref={stripRef}
        className="mobile-thumb-strip"
        role="tablist"
        aria-label="NutriLeaf app screens"
      >
        {screens.map((screen, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={screen.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-screen-index={idx}
              className={`mobile-thumb-card${isSelected ? ' is-selected' : ''}`}
              onClick={() => onSelectIndex(idx)}
            >
              <span className="mobile-thumb-frame">
                <img
                  src={screen.src}
                  alt={screen.label}
                  className="mobile-thumb-img"
                  loading="lazy"
                />
              </span>
              <span className="mobile-thumb-label">{screen.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ScreenshotLightbox({
  lightbox,
  onClose,
  onSelectIndex,
}) {
  if (!lightbox) return null;

  const { project, index } = lightbox;
  const isMobile = project.kind === 'mobile';
  const screens = isMobile ? project.screenshots : [];
  const activeScreen = isMobile ? screens[index] || screens[0] : null;

  const handleStep = (direction) => {
    if (!isMobile || !screens.length) return;
    onSelectIndex((index + direction + screens.length) % screens.length);
  };

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className={`lightbox-panel${isMobile ? ' lightbox-panel--mobile' : ''}`}>
        <div className="lightbox-header">
          <div>
            <span className="eyebrow" style={{ marginBottom: '0.25rem' }}>
              {project.title} · {isMobile ? `${index + 1} of ${screens.length}` : 'Web Preview'}
            </span>
            <h3 id="lightbox-title" className="lightbox-title">
              {isMobile ? activeScreen.title : `${project.title} — ${project.subtitle}`}
            </h3>
          </div>

          <div className="lightbox-header-actions">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>Open Live Site</span>
              </a>
            )}
            <button
              type="button"
              className="modal-close modal-close--inline"
              aria-label="Close screenshot viewer"
              onClick={onClose}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {isMobile ? (
          <>
            <div className="lightbox-mobile-stage">
              <button
                type="button"
                className="carousel-arrow carousel-arrow--lg"
                aria-label="Previous screenshot"
                onClick={() => handleStep(-1)}
              >
                <ChevronLeft size={20} />
              </button>

              <div className="lightbox-phone-frame">
                <div className="phone-notch" aria-hidden="true" />
                <div className="lightbox-phone-screen">
                  <img
                    src={activeScreen.src}
                    alt={`NutriLeaf — ${activeScreen.title}`}
                    className="lightbox-phone-img"
                  />
                </div>
                <div className="phone-home-bar" aria-hidden="true" />
              </div>

              <button
                type="button"
                className="carousel-arrow carousel-arrow--lg"
                aria-label="Next screenshot"
                onClick={() => handleStep(1)}
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <p className="lightbox-caption">{activeScreen.caption}</p>

            <div className="lightbox-thumb-strip" role="tablist" aria-label="All NutriLeaf screenshots">
              {screens.map((screen, idx) => (
                <button
                  key={screen.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === index}
                  className={`mobile-thumb-card${idx === index ? ' is-selected' : ''}`}
                  onClick={() => onSelectIndex(idx)}
                >
                  <span className="mobile-thumb-frame">
                    <img src={screen.src} alt={screen.label} className="mobile-thumb-img" />
                  </span>
                  <span className="mobile-thumb-label">{screen.label}</span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="lightbox-web-frame">
            <div className="browser-chrome">
              <div className="browser-dots" aria-hidden="true">
                <span className="browser-dot browser-dot--espresso" />
                <span className="browser-dot browser-dot--charcoal" />
                <span className="browser-dot browser-dot--ivory" />
              </div>
              <div className="browser-address">
                <Lock size={12} aria-hidden="true" />
                <span className="browser-address-text">{project.displayHost}</span>
              </div>
            </div>
            <img
              src={project.screenshot}
              alt={project.screenshotAlt}
              className="lightbox-web-img"
            />
          </div>
        )}
      </div>
    </div>
  );
}
