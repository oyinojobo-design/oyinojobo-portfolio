import SectionHead from "./SectionHead.jsx";
import Reveal from "./Reveal.jsx";

export default function Experience({ roles }) {
  return (
    <section id="work">
      <SectionHead tag="01" title="Experience" />
      {roles.map((job) => (
        <Reveal className="role" variant="left" key={job.role}>
          <div className="when">
            {job.when[0]}
            <br />
            {job.when[1]}
          </div>
          <div>
            <h3>{job.role}</h3>
            <div className="org">{job.org}</div>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
