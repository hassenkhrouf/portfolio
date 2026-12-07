import { useEffect, useState } from "react";

const links = [
  ["about", "about"],
  ["work", "work"],
  ["experience", "experience"],
  ["skills", "skills"],
  ["contact", "contact"],
];

export default function Nav({ t, lang, theme, onLangChange, onThemeToggle }) {
  const [open, setOpen] = useState(false);

  // Close the mobile menu when the viewport grows past the breakpoint,
  // otherwise it stays "open" invisibly and traps the next click.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 901px)");
    const onChange = (event) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="topbar">
      <div className="topbar__inner">
        <a className="brand" href="#top">
          <span className="brand__mark" aria-hidden="true">
            HK
          </span>
          <span className="brand__name">
            hassen<em>.khrouf</em>
          </span>
          <span className="sr-only"> — {t.nav.home}</span>
        </a>

        <nav
          id="site-menu"
          className={`topbar__nav${open ? " is-open" : ""}`}
          aria-label={t.nav.sections}
        >
          {links.map(([key, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {t.nav[key]}
            </a>
          ))}
        </nav>

        <div className="topbar__tools">
          <div className="lang" role="group" aria-label={t.nav.language}>
            <button
              type="button"
              className={lang === "en" ? "is-active" : ""}
              onClick={() => onLangChange("en")}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
            <button
              type="button"
              className={lang === "fr" ? "is-active" : ""}
              onClick={() => onLangChange("fr")}
              aria-pressed={lang === "fr"}
            >
              FR
            </button>
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={onThemeToggle}
            aria-label={theme === "dark" ? t.nav.themeToLight : t.nav.themeToDark}
            title={theme === "dark" ? t.nav.themeToLight : t.nav.themeToDark}
          >
            <svg
              className="icon-sun"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            <svg
              className="icon-moon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.5 6.5 0 0 0 9.8 9.8Z" />
            </svg>
          </button>

          <a className="btn btn--sm topbar__cta" href="#contact">
            {t.nav.cta}
          </a>

          <button
            type="button"
            className={`menu-btn${open ? " is-open" : ""}`}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={t.nav.menu}
            onClick={() => setOpen((value) => !value)}
          >
            <i />
            <i />
            <i />
          </button>
        </div>
      </div>
    </header>
  );
}
