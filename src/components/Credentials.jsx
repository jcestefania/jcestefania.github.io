import React from "react";
import "./styles/Credentials.css";

function FlagIcon({ country }) {
  if (country === "es") {
    return (
      <svg className="flag-svg" viewBox="0 0 24 16" aria-hidden="true">
        <rect width="24" height="16" rx="2" fill="#AA151B" />
        <rect y="4" width="24" height="8" fill="#F1BF00" />
      </svg>
    );
  }

  if (country === "gb") {
    return (
      <svg className="flag-svg" viewBox="0 0 24 16" aria-hidden="true">
        <rect width="24" height="16" rx="2" fill="#012169" />
        <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
        <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.6" />
        <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="5" />
        <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="2.8" />
      </svg>
    );
  }

  return (
    <svg className="flag-svg" viewBox="0 0 24 16" aria-hidden="true">
      <rect width="8" height="16" fill="#002395" />
      <rect x="8" width="8" height="16" fill="#FFFFFF" />
      <rect x="16" width="8" height="16" fill="#ED2939" />
    </svg>
  );
}

const ExternalArrowIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

function Credentials({ t }) {
  const c = t.credentials;

  return (
    <section id="credentials" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">{c.eyebrow}</p>
            <h2 className="section-title">{c.title}</h2>
          </div>
        </div>

        <div className="credentials-grid">
          <article className="credential-card reveal">
            <h3>{c.languagesTitle}</h3>
            <ul className="language-list">
              {c.languages.map((langItem) => (
                <li key={langItem.name} className="language-item">
                  <div className="language-name">
                    <FlagIcon country={langItem.flag} />
                    <span>{langItem.name}</span>
                  </div>
                  <span className="language-level">{langItem.level}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="credential-card reveal">
            <h3>{c.certificationsTitle}</h3>
            <div className="cert-list">
              {c.certifications.map((cert) => (
                <div key={cert.title} className="cert-item">
                  <div className="cert-header">
                    {cert.logo && (
                      <div className="cert-logo-badge">
                        <img
                          src={cert.logo}
                          alt={cert.logoAlt}
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="cert-copy">
                      <p className="cert-issuer">{cert.issuer}</p>
                      <h4 className="cert-title">{cert.title}</h4>
                      <p className="cert-subtitle">{cert.subtitle}</p>
                    </div>
                  </div>

                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-link"
                    >
                      <span>{cert.cta}</span>
                      <ExternalArrowIcon />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Credentials;
