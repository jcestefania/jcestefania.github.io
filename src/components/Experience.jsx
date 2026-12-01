import React from "react";
import "./styles/Timeline.css";

function Experience({ t }) {
  const exp = t.experience;

  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">{exp.eyebrow}</p>
            <h2 className="section-title">{exp.title}</h2>
          </div>
        </div>

        <div className="timeline">
          {exp.items.map((item) => (
            <article key={item.company + item.role} className="timeline-item reveal">
              <div className="timeline-dot" aria-hidden="true" />
              <div className="timeline-card">
                <div className="timeline-card-header">
                  <div>
                    <div className="timeline-meta">
                      <span className="timeline-date">{item.date}</span>
                      {item.location && (
                        <span className="timeline-location">· {item.location}</span>
                      )}
                    </div>
                    <h3>{item.role}</h3>
                    <p className="timeline-org">{item.company}</p>
                  </div>

                  {item.logo && (
                    <div className="org-logo-badge">
                      <img src={item.logo} alt={item.logoAlt} loading="lazy" />
                    </div>
                  )}
                </div>

                {item.summary && (
                  <p className="timeline-summary">{item.summary}</p>
                )}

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

export default Experience;
