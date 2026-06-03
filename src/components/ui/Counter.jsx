import { useEffect, useRef, useState } from "react";

export function Counter({ end, suffix = "", duration = 1800, decimals = 0 }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        let start = null;

        function step(ts) {
          if (!start) start = ts;
          const p = Math.min((ts - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const current = eased * end;
          setVal(decimals ? Number(current.toFixed(decimals)) : Math.round(current));
          if (p < 1) requestAnimationFrame(step);
        }

        requestAnimationFrame(step);
      },
      { threshold: 0.5 }
    );

    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [end, duration, decimals]);

  const display = decimals ? val.toFixed(decimals) : val.toLocaleString();

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}
