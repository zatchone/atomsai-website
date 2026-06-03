import { MANIFESTO } from "../../data/homeContent";
import { SectionHeading } from "../ui/SectionHeading";

export function Manifesto() {
  return (
    <section className="section">
      <div className="section-inner">
        <SectionHeading eyebrow={MANIFESTO.eyebrow} title="While others build features, we build futures." />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2.5rem",
            alignItems: "start",
          }}
          className="grid-2"
        >
          <div>
            {MANIFESTO.paragraphs.slice(0, 3).map((p, i) => (
              <p
                key={i}
                className={`reveal reveal-delay-${i + 1}`}
                style={{
                  fontSize: 15,
                  color: "var(--text2)",
                  lineHeight: 1.8,
                  fontWeight: 300,
                  marginBottom: "1.25rem",
                }}
              >
                {p}
              </p>
            ))}
          </div>
          <div
            className="reveal reveal-delay-2"
            style={{
              padding: "2rem",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 16,
              borderLeft: "3px solid var(--blue)",
            }}
          >
            {MANIFESTO.paragraphs.slice(3).map((p, i) => (
              <p
                key={i}
                style={{
                  fontSize: 14,
                  color: "var(--text2)",
                  lineHeight: 1.75,
                  fontWeight: 300,
                  marginBottom: i < MANIFESTO.paragraphs.length - 4 ? "1rem" : 0,
                }}
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
