import Reveal from "./Reveal";

export default function Skills({ t }) {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="eyebrow">{t.skills.eyebrow}</p>
          <h2 className="h2">{t.skills.title}</h2>
        </Reveal>

        <div className="skills">
          {t.skills.groups.map((group, index) => (
            <Reveal className="skills__group" key={group.name} delay={index * 40}>
              <h3 className="skills__name">{group.name}</h3>
              <ul className="tags tags--plain">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
