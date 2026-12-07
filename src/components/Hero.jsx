import { profile } from "../i18n";

export default function Hero({ t }) {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero__panel panel">
          <div className="hero__media">
            <div className="portrait">
              <img
                src={profile.photo}
                alt={t.hero.portraitAlt}
                width="520"
                height="640"
                fetchPriority="high"
              />
            </div>
            <p className="badge">
              <span className="badge__dot" aria-hidden="true" />
              {t.hero.eyebrow}
            </p>
            <p className="tag">{t.hero.tag}</p>
            <span className="hexmark" aria-hidden="true">
              <span>{"</>"}</span>
            </span>
          </div>

          <div className="hero__copy">
            <p className="code">{t.hero.code}</p>

            <h1 className="hero__title">
              <span>{t.hero.titleA}</span>
              <span>
                <span className="hero__accent">{t.hero.titleB}</span>
                <span className="hero__caret" aria-hidden="true">
                  _
                </span>
              </span>
            </h1>

            <p className="hero__role">{t.hero.role}</p>
            <p className="hero__intro">{t.hero.intro}</p>

            <ul className="tech" aria-label={t.hero.techLabel}>
              {t.hero.tech.map((item) => (
                <li key={item.name} title={item.name}>
                  <b aria-hidden="true">{item.short}</b>
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>

            <div className="hero__actions">
              <a className="btn" href="#work">
                {t.hero.primary}
                <span aria-hidden="true">↗</span>
              </a>
              <a className="link-underline" href={profile.cv} download>
                {t.hero.secondary}
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>

        <dl className="stats panel">
          {t.stats.map((stat) => (
            <div key={stat.label}>
              <dt>
                {stat.value}
                {stat.suffix ? <sup>{stat.suffix}</sup> : null}
              </dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
