import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function useScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Reset all reveal elements first
    document.querySelectorAll(".reveal").forEach((el) => {
      el.classList.remove("visible");
    });

    // Delay observer setup until after scroll is at 0 and paint is complete
    let io;
    const rafId = requestAnimationFrame(() => {
      const timerId = setTimeout(() => {
        io = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add("visible");
                io.unobserve(e.target);
              }
            });
          },
          { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }
        );

        document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
      }, 80);

      return () => clearTimeout(timerId);
    });

    return () => {
      cancelAnimationFrame(rafId);
      if (io) io.disconnect();
    };
  }, [pathname]);
}
