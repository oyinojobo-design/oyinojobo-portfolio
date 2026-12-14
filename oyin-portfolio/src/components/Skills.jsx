import SectionHead from "./SectionHead.jsx";
import Reveal from "./Reveal.jsx";

export default function Skills({ groups }) {
  return (
    <section id="skills">
      <SectionHead tag="03" title="Skills" />
      <div className="skill-groups">
        {groups.map((group, i) => (
          <Reveal key={group.group} delay={(i % 3) * 90}>
            <h4>{group.group}</h4>
            <div className="pill-row">
              {group.items.map((item) => (
                <span className="pill" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
