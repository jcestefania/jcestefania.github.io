import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  CONTACT_EMAIL,
  CV_FILENAMES,
  CV_URLS,
  GITHUB_URL,
  LINKEDIN_URL,
} from "../data/portfolioData";
import "./styles/ContactForm.css";

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 9h4v12H3V9zm7 0h3.8v1.64h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.58c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95V21h-4V9z" />
  </svg>
);

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>
);

const DownloadIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

function ContactForm({ lang, t }) {
  const form = useRef(null);
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (sending || !form.current) return;

    setSending(true);
    setStatus(null);

    const serviceID = "service_y21rwxb";
    const templateID = "template_5ftku8q";
    const publicKey = "UpwKRU1UEsDOdpi2w";

    emailjs.sendForm(serviceID, templateID, form.current, publicKey).then(
      () => {
        setSending(false);
        setStatus({ type: "success", text: t.contact.successMsg });
        form.current.reset();
      },
      () => {
        setSending(false);
        setStatus({ type: "error", text: t.contact.errorMsg });
      }
    );
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-card reveal">
          <div className="contact-info">
            <div className="contact-copy">
              <p className="section-eyebrow">{t.contact.eyebrow}</p>
              <h2 className="section-title">{t.contact.title}</h2>
              <p className="contact-desc">{t.contact.desc}</p>
            </div>

            <div className="contact-actions">
              <div className="email-box">
                <a href={`mailto:${CONTACT_EMAIL}`} className="email-address">
                  {CONTACT_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn btn-secondary btn-sm"
                >
                  {copied ? t.contact.copied : t.contact.copy}
                </button>
              </div>

              <div className="contact-links">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <LinkedinIcon />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <GithubIcon />
                  <span>GitHub</span>
                </a>
                <a
                  href={CV_URLS[lang]}
                  download={CV_FILENAMES[lang]}
                  className="btn btn-secondary"
                >
                  <DownloadIcon />
                  <span>{t.contact.cv}</span>
                </a>
              </div>
            </div>
          </div>

          <form ref={form} onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">{t.contact.formNameLabel}</label>
              <input
                type="text"
                id="name"
                name="from_name"
                placeholder={t.contact.formNamePlaceholder}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">{t.contact.formEmailLabel}</label>
              <input
                type="email"
                id="email"
                name="reply_to"
                placeholder={t.contact.formEmailPlaceholder}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">{t.contact.formMessageLabel}</label>
              <textarea
                id="message"
                name="message"
                placeholder={t.contact.formMessagePlaceholder}
                required
              />
            </div>

            <div className="form-footer">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={sending}
              >
                {sending ? t.contact.sending : t.contact.submit}
              </button>

              {status && (
                <p
                  className={`form-status ${status.type}`}
                  role="status"
                  aria-live="polite"
                >
                  {status.text}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
