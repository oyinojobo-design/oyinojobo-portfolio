import Reveal from "./Reveal.jsx";

export default function Footer({ email, emailHref, linkedin, github, location }) {
  return (
    <footer id="contact">
      <Reveal>
      <div className="eyebrow" style={{ color: "var(--amber-soft)" }}>
        Get in touch
      </div>
      <h2>Let's build something.</h2>
      <a className="big" href={emailHref}>
        {email} →
      </a>
      <div className="contact-grid">
        <div>
          <span>LinkedIn</span>
          <a className="foot-link" href={linkedin.href} target="_blank" rel="noopener noreferrer">
            {linkedin.label}
          </a>
        </div>
        <div>
          <span>GitHub</span>
          <a className="foot-link" href={github.href} target="_blank" rel="noopener noreferrer">
            {github.label}
          </a>
        </div>
        <div>
          <span>Location</span>
          {location}
        </div>
      </div>
      </Reveal>
    </footer>
  );
}
