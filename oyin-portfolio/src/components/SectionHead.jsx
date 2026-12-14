import Reveal from "./Reveal.jsx";

export default function SectionHead({ tag, title }) {
  return (
    <Reveal className="section-head">
      <span className="tag">{tag}</span>
      <h2>{title}</h2>
    </Reveal>
  );
}
