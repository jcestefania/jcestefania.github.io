import React, { useState } from "react";
import "./styles/Header.css";

const SunIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

const MoonIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const MenuIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

function Header({ theme, toggleTheme, lang, toggleLang, t }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "#experience", label: t.nav.experience },
    { href: "#education", label: t.nav.education },
    { href: "#projects", label: t.nav.projects },
    { href: "#skills", label: t.nav.skills },
    { href: "#contact", label: t.nav.contact },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Juan Carlos Estefanía Ovejero">
          <span className="brand-mark">JCEO</span>
          <span className="brand-dot">.</span>
        </a>

        <nav
          className="main-nav"
          aria-label={lang === "es" ? "Navegación principal" : "Main navigation"}
        >
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-controls">
          <button
            type="button"
            className="control-btn lang-btn"
            onClick={toggleLang}
            aria-label={
              lang === "es"
                ? "Switch language to English"
                : "Cambiar idioma a español"
            }
            title="ES / EN"
          >
            <span className={`lang-option ${lang === "es" ? "active" : ""}`}>
              ES
            </span>
            <span className="lang-sep">/</span>
            <span className={`lang-option ${lang === "en" ? "active" : ""}`}>
              EN
            </span>
          </button>

          <button
            type="button"
            className="control-btn icon-btn"
            onClick={toggleTheme}
            aria-label={
              lang === "es"
                ? "Cambiar tema claro/oscuro"
                : "Toggle light/dark theme"
            }
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            className="control-btn icon-btn menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={lang === "es" ? "Abrir menú" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="mobile-nav"
          id="mobile-nav"
          aria-label={lang === "es" ? "Menú móvil" : "Mobile menu"}
        >
          <div className="container mobile-nav-inner">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;
