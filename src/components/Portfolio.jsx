import React, { useState } from "react";
import { projects } from "../data/portfolioData";
import "./styles/Portfolio.css";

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

function Portfolio({ lang, t }) {
  const [filter, setFilter] = useState("all");

  const filters = [
    { id: "all", label: t.projects.filterAll },
    { id: "ai", label: t.projects.filterAi },
    { id: "iot", label: t.projects.filterIot },
  ];

  const visibleProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">{t.projects.eyebrow}</p>
            <h2 className="section-title">{t.projects.title}</h2>
          </div>

          <div
            className="filter-bar"
            role="tablist"
            aria-label={
              lang === "es"
                ? "Filtrar proyectos por categoría"
                : "Filter projects by category"
            }
          >
            {filters.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-btn ${isActive ? "active" : ""}`}
                  onClick={() => setFilter(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="projects-grid" aria-live="polite">
          {visibleProjects.map((project) => (
            <article key={project.id} className="project-card">
              {project.image && (
                <div className="project-thumb">
                  <img
                    src={project.image}
                    alt={project.title[lang]}
                    loading="lazy"
                  />
                </div>
              )}

              <div className="project-top">
                <div className="project-badges">
                  {project.featured && (
                    <span className="featured-badge">{t.projects.featured}</span>
                  )}
                </div>
                <span className="project-date">{project.date[lang]}</span>
              </div>

              <h3 className="project-title">{project.title[lang]}</h3>
              <p className="project-desc">{project.description[lang]}</p>

              <ul className="project-highlights">
                {project.highlights[lang].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="project-footer">
                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  <span>{t.projects.viewCode}</span>
                  <ExternalArrowIcon />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
