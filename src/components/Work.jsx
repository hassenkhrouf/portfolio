import Reveal from "./Reveal";
import { profile } from "../i18n";

export default function Work({ t }) {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="eyebrow">{t.work.eyebrow}</p>
          <h2 className="h2">{t.work.title}</h2>
        </Reveal>

        <div className="work">
          {t.work.items.map((project, index) => (
            <Reveal
              className={`card${
                index === t.work.items.length - 1 && t.work.items.length % 2 === 1
                  ? " card--wide"
                  : ""
              }`}
              key={project.name}
              delay={index * 60}
            >
              <a className="card__media" href={project.demo} target="_blank" rel="noreferrer">
                <img
                  src={project.image}
                  alt={`${project.name} interface`}
                  loading="lazy"
                  width="1440"
                  height="900"
                />
              </a>

              <div className="card__body">
                <div className="card__top">
                  <h3 className="h3">{project.name}</h3>
                  <div className="card__links">
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      {t.work.live} ↗
                    </a>
                    <a href={project.repo} target="_blank" rel="noreferrer">
                      {t.work.code} ↗
                    </a>
                  </div>
                </div>
                <p>{project.body}</p>
                <ul className="tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <a className="link-more" href={profile.github} target="_blank" rel="noreferrer">
          {t.work.more} ↗
        </a>
      </div>
    </section>
  );
}
