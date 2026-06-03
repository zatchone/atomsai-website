import { TRUST_BAR } from "../../data/homeContent";
import { Counter } from "../ui/Counter";

export function TrustBar() {
  return (
    <div
      style={{
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        background: "rgba(6,12,24,0.85)",
        padding: "2.5rem clamp(1.25rem, 4vw, 2rem)",
      }}
    >
      <div
        className="grid-4"
        style={{
          maxWidth: "var(--container)",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "2rem",
        }}
      >
        {TRUST_BAR.map((s, i) => (
          <div key={s.label} className={`reveal reveal-delay-${(i % 4) + 1}`} style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                fontWeight: 800,
                letterSpacing: "-0.04em",
                background: "linear-gradient(135deg,#f0f4ff,rgba(96,165,250,0.9))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                marginBottom: "0.4rem",
              }}
            >
              <Counter end={s.value} suffix={s.suffix} decimals={s.decimals} />
            </div>
            <div style={{ fontSize: 13, color: "var(--text3)" }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
