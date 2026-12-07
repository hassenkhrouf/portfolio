import Reveal from "./Reveal";
import { profile } from "../i18n";

export default function Work({ t }) {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <Reveal className="panel">
          <p className="label">{t.work.eyebrow}</p>
          <h2 className="h2">{t.work.title}</h2>

          <div className="work">
            {t.work.items.map((project, index) => (
              <article className="project" key={project.name}>
                <a
                  className="project__media"
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.name} — ${t.work.live}`}
                >
                  <span className="project__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <img
                    className="project__img"
                    src={project.image}
                    alt={`${project.name} interface`}
                    loading="lazy"
                    width="1440"
                    height="900"
                  />
                </a>

                <div className="project__body">
                  <h3 className="h3">{project.name}</h3>
                  <p>{project.body}</p>
                  <ul className="tags">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <div className="project__links">
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      {t.work.live} <span aria-hidden="true">↗</span>
                    </a>
                    {project.repo ? (
                      <a href={project.repo} target="_blank" rel="noreferrer">
                        {t.work.code} <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <span className="project__private">{t.work.privateRepo}</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="work__more">
            <a className="link-underline" href={profile.github} target="_blank" rel="noreferrer">
              {t.work.more}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
