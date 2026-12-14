export default function Marquee({ items }) {
  const row = items.map((item, i) => (
    <span key={`${item}-${i}`}>
      {item}
      <b className="sep"> / </b>
    </span>
  ));
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-band">
        <div className="marquee-track">
          {row}
          {row}
        </div>
      </div>
    </div>
  );
}
