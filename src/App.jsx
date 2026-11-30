import { useEffect, useState } from "react";
import { content } from "./i18n";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const STORAGE_KEY = "hk-lang";

function initialLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "fr") return saved;
  } catch {
    /* storage can be unavailable in private mode */
  }
  return navigator.language?.toLowerCase().startsWith("fr") ? "fr" : "en";
}

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", t.meta.description);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang, t]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav t={t} lang={lang} onLangChange={setLang} />
      <main id="main">
        <Hero t={t} />
        <About t={t} />
        <Services t={t} />
        <Work t={t} />
        <Experience t={t} />
        <Education t={t} />
        <Skills t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
