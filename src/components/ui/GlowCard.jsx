/**
 * GlowCard — Enterprise feature card with:
 * - Mouse-tracked radial glow (--mx, --my CSS vars)
 * - Optional continuous border-beam light trail (.border-beam class)
 * - Fractional border compositing: inset 0 1px 0 rgba(255,255,255,0.05)
 * - Hardware-accelerated hover at exactly 150ms
 */
export function GlowCard({
  children,
  className = "",
  style = {},
  onClick,
  as: Tag = "div",
  beam = false,
}) {
  const onMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <Tag
      className={`glow-card${beam ? " border-beam" : ""} ${className}`}
      onMouseMove={onMove}
      style={{
        /* Fractional border compositing — razor-sharp premium top highlight */
        boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.05), 0 1px 3px rgba(0,0,0,0.5)",
        ...style,
      }}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick(e);
              }
            }
          : undefined
      }
    >
      {children}
    </Tag>
  );
}
