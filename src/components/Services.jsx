import Reveal from "./Reveal";

export default function Services({ t }) {
  return (
    <section className="section section--tight" id="services">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="eyebrow">{t.services.eyebrow}</p>
          <h2 className="h2">{t.services.title}</h2>
        </Reveal>

        <div className="services">
          {t.services.items.map((item, index) => (
            <Reveal className="service" key={item.title} delay={index * 70}>
              <span className="service__index">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="h3">{item.title}</h3>
              <p>{item.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
