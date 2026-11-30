import Reveal from "./Reveal";

export default function About({ t }) {
  return (
    <section className="section" id="about">
      <div className="wrap about">
        <Reveal className="about__head">
          <p className="eyebrow">{t.about.eyebrow}</p>
          <h2 className="h2">{t.about.title}</h2>
        </Reveal>

        <div className="about__body">
          <Reveal className="about__text" delay={80}>
            {t.about.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal className="about__langs" delay={160}>
            <h3 className="h3">{t.about.languagesTitle}</h3>
            <ul>
              {t.about.languages.map((language) => (
                <li key={language.name}>
                  <span>{language.name}</span>
                  <span className="muted">{language.level}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
