import { profile } from "../i18n";

export default function Hero({ t }) {
  return (
    <section className="hero" id="top">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">
            <span className="dot" aria-hidden="true" />
            {t.hero.eyebrow}
          </p>

          <h1 className="hero__title">
            <span className="hero__name">{t.hero.name}</span>
            <span className="hero__role">
              {t.hero.roleA}
              <em>{t.hero.roleB}</em>
            </span>
          </h1>

          <p className="hero__intro">{t.hero.intro}</p>

          <div className="hero__actions">
            <a className="btn" href="#work">
              {t.hero.primary}
              <span aria-hidden="true">↓</span>
            </a>
            <a className="btn btn--ghost" href={profile.cv} download>
              {t.hero.secondary}
            </a>
          </div>

          <p className="hero__meta">{t.hero.meta}</p>
        </div>

        <div className="hero__aside">
          <div className="portrait">
            <img src={profile.photo} alt="Portrait of Hassen Khrouf" width="520" height="640" />
            <span className="portrait__ring" aria-hidden="true" />
          </div>
          <ul className="chips" aria-label="Core stack">
            <li>Java</li>
            <li>TypeScript</li>
            <li>Spring Boot</li>
            <li>Angular</li>
            <li>React</li>
            <li>PostgreSQL</li>
          </ul>
        </div>
      </div>

      <div className="wrap">
        <dl className="stats">
          {t.stats.map((stat) => (
            <div className="stats__item" key={stat.label}>
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
