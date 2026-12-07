import Reveal from "./Reveal";

export default function Services({ t }) {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <Reveal className="panel">
          <p className="label">{t.services.eyebrow}</p>
          <h2 className="h2">{t.services.title}</h2>

          <div className="services">
            {t.services.items.map((item, index) => (
              <article className="service" key={item.title}>
                <span className="service__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="h3">{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
