import { IMPACT_METRICS } from "../../data/homeContent";
import { Counter } from "../ui/Counter";
import { GlowCard } from "../ui/GlowCard";
import { SectionHeading } from "../ui/SectionHeading";

export function ImpactMetrics() {
  return (
    <section className="section" style={{ background: "linear-gradient(to bottom, var(--bg), var(--bg1))" }}>
      <div className="section-inner">
        <SectionHeading
          eyebrow="Outcomes"
          title="The difference is architecture, measurement, and depth."
          subtitle="The difference between AI automation and AI transformation isn't just scale — it's how intelligence layers integrate with your existing systems."
        />
        <div
          className="grid-3"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1rem",
          }}
        >
          {IMPACT_METRICS.map((m, i) => (
            <GlowCard key={m.title} className={`reveal reveal-delay-${i + 1}`} style={{ padding: "2.25rem" }}>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                  color: "var(--blue2)",
                  marginBottom: "0.75rem",
                }}
              >
                <Counter end={m.value} suffix={m.suffix} decimals={m.decimals} />
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 18,
                  fontWeight: 600,
                  marginBottom: "0.65rem",
                  letterSpacing: "-0.02em",
                }}
              >
                {m.title}
              </h3>
              <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.65, fontWeight: 300 }}>{m.description}</p>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
