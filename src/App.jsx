import { useEffect, useState } from "react";
import { content } from "./i18n";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Work from "./components/Work";
import Journey from "./components/Journey";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const LANG_KEY = "hk-lang";
const THEME_KEY = "hk-theme";

function initialLang() {
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved === "en" || saved === "fr") return saved;
  } catch {
    /* storage can be unavailable in private mode */
  }
  return navigator.language?.toLowerCase().startsWith("fr") ? "fr" : "en";
}

// index.html sets data-theme before the first paint, so read it instead of
// recomputing the preference and risking a flash.
function initialTheme() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const [theme, setTheme] = useState(initialTheme);
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", t.meta.description);
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang, t]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "light" ? "#f3f3ee" : "#08090c");
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  return (
    <>
      <a className="skip" href="#main">
        {t.nav.skip}
      </a>

      <Nav
        t={t}
        lang={lang}
        theme={theme}
        onLangChange={setLang}
        onThemeToggle={() => setTheme((value) => (value === "dark" ? "light" : "dark"))}
      />

      <main id="main">
        <Hero t={t} />
        <About t={t} />
        <Services t={t} />
        <Work t={t} />
        <Journey t={t} />
        <Skills t={t} />
        <Contact t={t} />
      </main>

      <Footer t={t} />
    </>
  );
}
