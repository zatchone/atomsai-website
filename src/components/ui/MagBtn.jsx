import { Loader2 } from "lucide-react";

/**
 * MagBtn — Magnetic hover button
 * - Translates subtly toward cursor (0.18 factor)
 * - Morphs to Loader2 spinner when loading=true
 * - Disables clicks during loading to prevent double-submit
 * - All 150ms transitions for enterprise-grade responsiveness
 */
export function MagBtn({ children, className = "", onClick, style = {}, type = "button", disabled, loading: loadingProp }) {
  const onMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${dx * 0.18}px,${dy * 0.18}px)`;
  };
  const onLeave = (e) => { e.currentTarget.style.transform = "translate(0,0)"; };

  const isLoading = loadingProp;

  return (
    <button
      type={type}
      className={`mag-btn ${className}`}
      onMouseMove={!isLoading ? onMove : undefined}
      onMouseLeave={!isLoading ? onLeave : undefined}
      onClick={onClick}
      disabled={disabled || isLoading}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "0.45rem",
        opacity: (disabled && !isLoading) ? 0.45 : 1,
        cursor: isLoading ? "wait" : disabled ? "not-allowed" : "pointer",
        transition: "transform 150ms cubic-bezier(0.16,1,0.3,1), box-shadow 150ms ease, opacity 150ms ease",
        ...style,
      }}
    >
      {isLoading && (
        <Loader2
          size={13}
          strokeWidth={2.5}
          style={{ animation: "spin 0.7s linear infinite", flexShrink: 0 }}
        />
      )}
      {children}
    </button>
  );
}
