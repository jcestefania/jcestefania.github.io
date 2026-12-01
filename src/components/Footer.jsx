import React, { useEffect, useState } from "react";
import "./styles/Footer.css";

function Footer({ lang, t }) {
  const [lastUpdatedIso, setLastUpdatedIso] = useState("2026-12-01");

  useEffect(() => {
    let active = true;

    async function fetchLastCommit() {
      try {
        const res = await fetch(
          "https://api.github.com/repos/jcestefania/jcestefania.github.io/commits?per_page=1",
          { headers: { Accept: "application/vnd.github+json" } }
        );
        if (!res.ok) return;
        const commits = await res.json();
        const commitDate = commits?.[0]?.commit?.committer?.date;
        if (active && commitDate) {
          setLastUpdatedIso(commitDate);
        }
      } catch {
        // Keep fallback date if offline or rate-limited
      }
    }

    fetchLastCommit();
    return () => {
      active = false;
    };
  }, []);

  const parsed = new Date(lastUpdatedIso);
  const validDate = !Number.isNaN(parsed.getTime());
  const locale = lang === "es" ? "es-ES" : "en-US";
  const formattedDate = validDate
    ? new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(parsed)
    : lastUpdatedIso;

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-meta">
          <p>© {new Date().getFullYear()} Juan Carlos Estefanía Ovejero</p>
          <span className="footer-sep" aria-hidden="true">
            ·
          </span>
          <p className="last-updated">
            <span>{t.footer.lastUpdated}</span>{" "}
            <time
              dateTime={validDate ? parsed.toISOString().slice(0, 10) : undefined}
            >
              {formattedDate}
            </time>
          </p>
        </div>

        <a href="#top" className="back-top">
          {t.footer.backTop}
        </a>
      </div>
    </footer>
  );
}

export default Footer;
