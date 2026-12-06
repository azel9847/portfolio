import { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const { contact } = portfolioData;
  const [formState, setFormState] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedNotice, setSubmittedNotice] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formState.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formState.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formState.subject.trim()) {
      nextErrors.subject = 'Please add a subject.';
    }
    if (!formState.message.trim()) {
      nextErrors.message = 'Please write a short message.';
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedNotice('');
      return;
    }

    const emailSubject = encodeURIComponent(formState.subject.trim());
    const emailBody = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );
    const mailtoUrl = `mailto:${contact.email}?subject=${emailSubject}&body=${emailBody}`;

    window.location.href = mailtoUrl;
    setSubmittedNotice(
      `Your email app should open with your message addressed to ${contact.email}. If it did not open, you can email directly or use the Copy button.`
    );
    setFormState(INITIAL_FORM);
  };

  return (
    <section id="contact" className="section section--bordered">
      <div className="container">
        <div className="contact-grid">
          <div data-reveal>
            <span className="eyebrow">{contact.eyebrow}</span>
            <h2 className="section-title">{contact.headline}</h2>
            <p className="section-lead">{contact.description}</p>

            <div className="contact-cards">
              <div className="contact-item">
                <a href={`mailto:${contact.email}`} className="contact-item-main">
                  <span className="contact-icon-wrap" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <span>
                    <span className="contact-label" style={{ display: 'block' }}>
                      Email
                    </span>
                    <span className="contact-value">{contact.email}</span>
                  </span>
                </a>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Check size={13} /> Copied
                    </span>
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Copy size={13} /> Copy
                    </span>
                  )}
                </button>
              </div>

              <a href={contact.phoneHref} className="contact-item">
                <span className="contact-item-main">
                  <span className="contact-icon-wrap" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <span>
                    <span className="contact-label" style={{ display: 'block' }}>
                      Contact Number
                    </span>
                    <span className="contact-value">{contact.phone}</span>
                  </span>
                </span>
              </a>

              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <span className="contact-item-main">
                  <span className="contact-icon-wrap" aria-hidden="true">
                    <Github size={18} />
                  </span>
                  <span>
                    <span className="contact-label" style={{ display: 'block' }}>
                      GitHub
                    </span>
                    <span className="contact-value">{contact.githubHandle}</span>
                  </span>
                </span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>

              {contact.linkedinUrl ? (
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item"
                >
                  <span className="contact-item-main">
                    <span className="contact-icon-wrap" aria-hidden="true">
                      <Linkedin size={18} />
                    </span>
                    <span>
                      <span className="contact-label" style={{ display: 'block' }}>
                        LinkedIn
                      </span>
                      <span className="contact-value">{contact.linkedinUrl}</span>
                    </span>
                  </span>
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              ) : (
                <div className="contact-item" aria-label="LinkedIn profile placeholder">
                  <span className="contact-item-main">
                    <span className="contact-icon-wrap" aria-hidden="true">
                      <Linkedin size={18} />
                    </span>
                    <span>
                      <span className="contact-label" style={{ display: 'block' }}>
                        LinkedIn (Placeholder)
                      </span>
                      <span className="contact-value" style={{ fontWeight: 500, opacity: 0.78 }}>
                        {contact.linkedinPlaceholder}
                      </span>
                    </span>
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="contact-form-card" data-reveal>
            <form className="form-grid" onSubmit={handleSubmit} noValidate>
              <div className="form-row-two">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="Your name"
                    value={formState.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    required
                  />
                  {errors.name && <p className="form-error">{errors.name}</p>}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="form-input"
                    placeholder="you@example.com"
                    value={formState.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    required
                  />
                  {errors.email && <p className="form-error">{errors.email}</p>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className="form-input"
                  placeholder="OJT / Internship Opportunity or Project Inquiry"
                  value={formState.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  required
                />
                {errors.subject && <p className="form-error">{errors.subject}</p>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="form-textarea"
                  placeholder="Tell me about the role, project, or collaboration..."
                  value={formState.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  required
                />
                {errors.message && <p className="form-error">{errors.message}</p>}
              </div>

              {submittedNotice && (
                <div className="form-status" role="status" aria-live="polite">
                  {submittedNotice}
                </div>
              )}

              <button type="submit" className="btn btn-primary" style={{ justifySelf: 'start' }}>
                <Send size={16} aria-hidden="true" />
                <span>Send Message</span>
              </button>

              <p className="form-footer-note">
                Uses your default email client (<code>mailto:</code>) so no third-party form
                service is required.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
