import { useEffect, useRef, useState } from "react";

// Wraps content so it swings into view in 3D the first time it scrolls on screen.
// variant: "up" (tips up from below) or "left" (swings in from the left)
export default function Reveal({ children, delay = 0, variant = "up", className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${variant} ${shown ? "in" : ""} ${className}`.trim()}
      style={{ "--d": `${delay}ms` }}
    >
      {children}
    </div>
  );
}
