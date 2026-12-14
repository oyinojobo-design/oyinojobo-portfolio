export default function Nav({ brand, links, active }) {
  return (
    <nav>
      <div className="brand mono">{brand}</div>
      <div className="links">
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={active === link.id ? "active" : ""}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
