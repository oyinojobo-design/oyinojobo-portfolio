import SectionHead from "./SectionHead.jsx";
import Reveal from "./Reveal.jsx";

export default function Education({ items }) {
  return (
    <section id="education">
      <SectionHead tag="04" title="Education" />
      {items.map((item) => (
        <Reveal className="role" variant="left" key={item.title}>
          <div className="when">{item.when}</div>
          <div>
            <h3>{item.title}</h3>
            <div className="org">{item.school}</div>
            {item.note && <p className="edu-note">{item.note}</p>}
          </div>
        </Reveal>
      ))}
    </section>
  );
}
