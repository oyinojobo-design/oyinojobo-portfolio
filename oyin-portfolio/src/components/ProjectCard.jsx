import { useRef } from "react";

// Tilts toward the cursor in 3D, with a soft light that follows the pointer.
export default function ProjectCard({ title, stack, description, link }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - py) * 12}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * 14}deg`);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    el.classList.add("tilting");
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.classList.remove("tilting");
  };

  return (
    <div className="card" ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className="card-top">
        <h3>{title}</h3>
        <span className="stack">{stack}</span>
      </div>
      <p>{description}</p>
      {link && (
        <div className="link-row">
          <a href={link.href} target="_blank" rel="noopener noreferrer">
            {link.label}
          </a>
        </div>
      )}
    </div>
  );
}
