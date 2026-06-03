import { TESTIMONIAL, TRUST_STATS } from "../../data/homeContent";
import { Counter } from "../ui/Counter";
import { GlowCard } from "../ui/GlowCard";
import { SectionHeading } from "../ui/SectionHeading";

export function TrustSection() {
  return (
    <section className="section">
      <div className="section-inner">
        <SectionHeading eyebrow="Proof" title="Trusted by Industry Leaders" align="center" />

        <div
          className="grid-3"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "2rem",
            marginBottom: "3rem",
            textAlign: "center",
          }}
        >
          {TRUST_STATS.map((s, i) => (
            <div key={i} className={`reveal reveal-delay-${i + 1}`}>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                  color: "var(--text)",
                  lineHeight: 1,
                }}
              >
                <Counter end={s.value} suffix={s.suffix} />
                {s.label && (
                  <span style={{ fontSize: "0.45em", color: "var(--text2)", marginLeft: 4 }}>{s.label}</span>
                )}
              </div>
              <p style={{ fontSize: 13, color: "var(--text3)", marginTop: "0.75rem", lineHeight: 1.6, maxWidth: 280, margin: "0.75rem auto 0" }}>
                {s.sublabel}
              </p>
            </div>
          ))}
        </div>

        <GlowCard className="reveal" style={{ padding: "2.5rem", textAlign: "center", maxWidth: 720, margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.1rem, 2.5vw, 1.35rem)",
              fontWeight: 500,
              lineHeight: 1.6,
              letterSpacing: "-0.02em",
              marginBottom: "1.25rem",
              fontStyle: "italic",
            }}
          >
            "{TESTIMONIAL.quote}"
          </p>
          <p style={{ fontSize: 13, color: "var(--text3)" }}>— {TESTIMONIAL.attribution}</p>
        </GlowCard>
      </div>
    </section>
  );
}
