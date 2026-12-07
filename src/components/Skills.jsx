import Reveal from "./Reveal";

// The marquee needs two identical copies so the -50% keyframe loops without a
// visible jump. The duplicate is hidden from assistive tech; the real list of
// skills is the text column next to it.
function MarqueeRow({ items, reverse, speed }) {
  return (
    <div className={`marquee__row${reverse ? " marquee__row--rev" : ""}`}>
      <ul className="marquee__track" style={{ "--speed": speed }}>
        {[...items, ...items].map((item, index) => (
          <li key={`${item.name}-${index}`} aria-hidden={index >= items.length}>
            <b>{item.short}</b>
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills({ t }) {
  const half = Math.ceil(t.skills.marquee.length / 2);
  const rowA = t.skills.marquee.slice(0, half);
  const rowB = t.skills.marquee.slice(half);

  return (
    <section className="section" id="skills">
      <div className="wrap">
        <Reveal className="panel">
          <p className="label">{t.skills.eyebrow}</p>
          <h2 className="h2">{t.skills.title}</h2>

          <div className="skills">
            <div className="marquee">
              <MarqueeRow items={rowA} speed="34s" />
              <MarqueeRow items={rowB} reverse speed="42s" />
            </div>

            <ul className="skill-list">
              {t.skills.groups.map((group) => (
                <li key={group.name}>
                  <strong>{group.name}:</strong> {group.items.join(", ")}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
