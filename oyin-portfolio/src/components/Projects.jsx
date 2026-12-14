import SectionHead from "./SectionHead.jsx";
import ProjectCard from "./ProjectCard.jsx";
import Reveal from "./Reveal.jsx";

export default function Projects({ items }) {
  return (
    <section id="projects">
      <SectionHead tag="02" title="Things I've built" />
      <div className="grid">
        {items.map((project, i) => (
          <Reveal key={project.title} delay={(i % 3) * 110}>
            <ProjectCard {...project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
