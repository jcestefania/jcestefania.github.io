import React from "react";
import profilePhoto from "../assets/img/image.png";
import {
  CONTACT_EMAIL,
  CV_FILENAMES,
  CV_URLS,
  GITHUB_URL,
  LINKEDIN_URL,
} from "../data/portfolioData";
import "./styles/Hero.css";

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

const ArrowRightIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 9h4v12H3V9zm7 0h3.8v1.64h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.58c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95V21h-4V9z" />
  </svg>
);

const MailIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

function Hero({ lang, t }) {
  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-content">
        <div className="hero-top">
          <div className="hero-text">
            <a href="#experience" className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>{t.hero.badge}</span>
            </a>

            <h1 className="hero-title">{t.hero.title}</h1>

            <p className="hero-subtitle">{t.hero.subtitle}</p>

            <div className="hero-actions">
              <a
                href={CV_URLS[lang]}
                download={CV_FILENAMES[lang]}
                className="btn btn-primary"
              >
                <DownloadIcon />
                <span>{t.hero.downloadCv}</span>
              </a>

              <a href="#projects" className="btn btn-secondary">
                <span>{t.hero.viewProjects}</span>
                <ArrowRightIcon />
              </a>
            </div>

            <div className="hero-socials">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <GithubIcon />
                <span>GitHub</span>
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <LinkedinIcon />
                <span>LinkedIn</span>
              </a>

              <a href={`mailto:${CONTACT_EMAIL}`} className="social-link">
                <MailIcon />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>
          </div>

          <div className="hero-photo-wrap">
            <img
              src={profilePhoto}
              alt="Juan Carlos Estefanía Ovejero"
              className="hero-photo"
              width="250"
              height="270"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
