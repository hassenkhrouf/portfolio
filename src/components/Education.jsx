import Reveal from "./Reveal";

export default function Education({ t }) {
  return (
    <section className="section section--tight" id="education">
      <div className="wrap education">
        <Reveal className="education__col">
          <p className="eyebrow">{t.education.eyebrow}</p>
          <h2 className="h2">{t.education.title}</h2>

          <ul className="degrees">
            {t.education.degrees.map((degree) => (
              <li key={degree.title}>
                <span className="degrees__period">{degree.period}</span>
                <h3 className="h3">{degree.title}</h3>
                <p className="muted">{degree.school}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="education__col" delay={100}>
          <h3 className="h3 education__sub">{t.education.certificationsTitle}</h3>
          <ul className="certs">
            {t.education.certifications.map((cert) => (
              <li key={cert.title}>
                <span>{cert.title}</span>
                <span className="muted">
                  {cert.issuer} · {cert.year}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
