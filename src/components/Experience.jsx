import Reveal from "./Reveal";

export default function Experience({ t }) {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="eyebrow">{t.experience.eyebrow}</p>
          <h2 className="h2">{t.experience.title}</h2>
        </Reveal>

        <ol className="timeline">
          {t.experience.items.map((job, index) => (
            <Reveal as="li" className="timeline__item" key={`${job.company}-${job.period}`} delay={index * 50}>
              <div className="timeline__when">{job.period}</div>
              <div className="timeline__what">
                <h3 className="h3">
                  {job.role}
                  <span className="timeline__company"> · {job.company}</span>
                </h3>
                <p className="timeline__place">{job.place}</p>
                <p>{job.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
