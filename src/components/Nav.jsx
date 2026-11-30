import { useEffect, useState } from "react";

const links = [
  ["about", "about"],
  ["work", "work"],
  ["experience", "experience"],
  ["skills", "skills"],
  ["contact", "contact"],
];

export default function Nav({ t, lang, onLangChange }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? " nav--scrolled" : ""}`}>
      <div className="nav__inner">
        <a className="nav__brand" href="#top" aria-label="Hassen Khrouf — home">
          <span className="nav__mark">HK</span>
          <span className="nav__name">Hassen Khrouf</span>
        </a>

        <nav className={`nav__links${open ? " is-open" : ""}`} aria-label="Sections">
          {links.map(([key, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {t.nav[key]}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <div className="lang" role="group" aria-label="Language">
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
          <a className="btn btn--small" href="#contact">
            {t.nav.cta}
          </a>
          <button
            type="button"
            className="nav__burger"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
