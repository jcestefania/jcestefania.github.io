import React from "react";
import "./styles/Timeline.css";

function Education({ t }) {
  const ed = t.education;

  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">{ed.eyebrow}</p>
            <h2 className="section-title">{ed.title}</h2>
          </div>
        </div>

        <div className="timeline">
          {ed.items.map((item) => (
            <article key={item.title} className="timeline-item reveal">
              <div className="timeline-dot" aria-hidden="true" />
              <div className="timeline-card">
                <div className="timeline-card-header">
                  <div>
                    <div className="timeline-meta">
                      <span className="timeline-date">{item.date}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p className="timeline-org">{item.org}</p>
                  </div>

                  {item.logo && (
                    <div className="org-logo-badge">
                      <img src={item.logo} alt={item.logoAlt} loading="lazy" />
                    </div>
                  )}
                </div>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="timeline-highlights">
                    {item.highlights.map((h) => (
                      <li key={h.strong}>
                        <strong>{h.strong}</strong> {h.text}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
