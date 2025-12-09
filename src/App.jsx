import { useState } from "react";
import Header from "./components/1-header/Header";
import Footer from "./components/5-footer/Footer";
import Hero from "./components/2-hero/Hero";
import Main from "./components/3-main/Main";
import Contact from "./components/4-contact/Contact";
import { useEffect } from "react";

function App() {
  const [scroll, setScroll] = useState(0);
  useEffect(() => {
    window.addEventListener("scroll", () => {
      setScroll(window.scrollY > 100 ? 1 : 0);
    });
  }, []);
  return (
    <div className="container" id="up">
      <Header />

      <Hero />
      <div className="divider" />
      <Main />
      <div className="divider" />
      <Contact />
      <div className="divider" />
      <Footer />
      {scroll && (
        <a href="#up" style={{ opacity: scroll, transition: "1s" }}>
          <button className="scroll2Top icon-keyboard_arrow_up"></button>
        </a>
      )}
    </div>
  );
}

export default App;
