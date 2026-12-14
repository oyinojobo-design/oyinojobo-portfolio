import NetworkScene from "./NetworkScene.jsx";

function Letters({ text, offset }) {
  return text.split("").map((ch, i) => (
    <span className="ch" style={{ "--i": offset + i }} key={i}>
      {ch}
    </span>
  ));
}

export default function Hero({ name, year, intro, chips }) {
  return (
    <header className="hero">
      <NetworkScene />
      <div className="hero-copy">
        <div className="eyebrow">Portfolio — {year}</div>
        <h1 className="name" aria-label={name.join(" ")}>
          <span aria-hidden="true">
            <Letters text={name[0]} offset={0} />
            <br />
            <Letters text={name[1]} offset={name[0].length} />
          </span>
        </h1>
        <p className="role-line">{intro}</p>
        <div className="status-bar">
          {chips.map((chip) => (
            <div className="status-chip" key={chip}>
              <span className="dot" />
              {chip}
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
