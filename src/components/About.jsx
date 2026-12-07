import Reveal from "./Reveal";

export default function About({ t }) {
  return (
    <section className="section" id="about">
      <div className="wrap split split--about">
        <Reveal className="panel about__main">
          <p className="label">{t.about.eyebrow}</p>
          <h2 className="h2">
            {t.about.titleLead} <em>{t.about.titleAccent}</em>
          </h2>
          <div>
            {t.about.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <Reveal className="panel about__side" delay={90}>
          <p className="label">{t.about.languagesTitle}</p>
          <ul className="langs">
            {t.about.languages.map((language) => (
              <li key={language.name}>
                <span>{language.name}</span>
                <b>{language.level}</b>
              </li>
            ))}
          </ul>

          <dl className="details">
            {t.about.details.map((detail) => (
              <div key={detail.label}>
                <dt>{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
