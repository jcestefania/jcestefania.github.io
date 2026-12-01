import React from "react";
import { skillGroups } from "../data/portfolioData";
import "./styles/Skills.css";

function SkillSvg({ type }) {
  if (type === "link") {
    return (
      <svg
        className="skill-svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    );
  }

  if (type === "bot") {
    return (
      <svg
        className="skill-svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="4" y="8" width="16" height="12" rx="2" />
        <path d="M12 4v4" />
        <circle cx="12" cy="3" r="1" />
        <path d="M9 14h.01M15 14h.01" />
      </svg>
    );
  }

  if (type === "chat") {
    return (
      <svg
        className="skill-svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    );
  }

  if (type === "neural") {
    return (
      <svg
        className="skill-svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="5" cy="6" r="2" />
        <circle cx="5" cy="18" r="2" />
        <circle cx="12" cy="12" r="2" />
        <circle cx="19" cy="6" r="2" />
        <circle cx="19" cy="18" r="2" />
        <path d="M7 7.5 10.5 10.5M7 16.5l3.5-3M13.5 10.5 17 7.5M13.5 13.5 17 16.5" />
      </svg>
    );
  }

  return (
    <svg
      className="skill-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </svg>
  );
}

function Skills({ t }) {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">{t.skills.eyebrow}</p>
            <h2 className="section-title">{t.skills.title}</h2>
          </div>
        </div>

        <div className="skills-grid">
          {t.skills.categories.map((category) => (
            <article key={category.key} className="skill-card reveal">
              <h3>{category.title}</h3>
              <div className="tag-list">
                {skillGroups[category.key].map((skill) => (
                  <span key={skill.name} className="skill-pill">
                    {skill.devicon ? (
                      <i className={skill.devicon} aria-hidden="true" />
                    ) : (
                      <SkillSvg type={skill.svg} />
                    )}
                    {skill.name}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
