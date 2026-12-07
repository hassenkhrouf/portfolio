import Reveal from "./Reveal";

export default function Journey({ t }) {
  return (
    <section className="section" id="experience">
      <div className="wrap split split--journey">
        <Reveal className="panel">
          <p className="label">{t.experience.eyebrow}</p>
          <h2 className="h2">{t.experience.title}</h2>

          <ol className="timeline">
            {t.experience.items.map((job) => (
              <li key={`${job.company}-${job.period}`}>
                <time>{job.period}</time>
                <div>
                  <h3 className="h3">
                    {job.role} <span>· {job.company}</span>
                  </h3>
                  <p className="place">{job.place}</p>
                  <p>{job.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="panel" id="education" delay={90}>
          <p className="label">{t.education.eyebrow}</p>
          <h2 className="h2">{t.education.title}</h2>

          <ul className="degrees">
            {t.education.degrees.map((degree) => (
              <li key={degree.title}>
                <time>{degree.period}</time>
                <h3 className="h3">{degree.title}</h3>
                <p>{degree.school}</p>
              </li>
            ))}
          </ul>

          <p className="label label--sub">{t.education.certificationsTitle}</p>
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
