export function SectionHeading({ eyebrow, title, subtitle, align = "left", className = "" }) {
  return (
    <header
      className={className}
      style={{ textAlign: align, marginBottom: subtitle ? "3rem" : "2.5rem" }}
    >
      {eyebrow && <p className="reveal eyebrow" style={{ marginBottom: "0.75rem" }}>{eyebrow}</p>}
      {title && (
        <h2 className="reveal reveal-delay-1 section-title" style={{ marginBottom: subtitle ? "0.75rem" : 0 }}>
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="reveal reveal-delay-2 section-sub" style={{ margin: align === "center" ? "0 auto" : undefined }}>
          {subtitle}
        </p>
      )}
    </header>
  );
}
