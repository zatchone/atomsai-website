import { CAPABILITIES } from "../../data/homeContent";
import { GlowCard } from "../ui/GlowCard";
import { SectionHeading } from "../ui/SectionHeading";
import { Network, Bot, Brain, Layers } from "lucide-react";

const ICONS = [
  <Network size={22} color="var(--blue2)" strokeWidth={1.5} />,
  <Bot     size={22} color="var(--teal)"  strokeWidth={1.5} />,
  <Brain   size={22} color="var(--purple)" strokeWidth={1.5} />,
  <Layers  size={22} color="var(--amber)" strokeWidth={1.5} />,
];

export function Capabilities() {
  return (
    <section className="section">
      <div className="section-inner">
        <SectionHeading
          eyebrow="Capabilities"
          title="We build systems that think, learn, and scale."
          subtitle="Every implementation is a case study. Every case study informs our research. Every research breakthrough accelerates the next implementation."
        />
        <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "1rem" }}>
          {CAPABILITIES.map((c, i) => (
            <GlowCard key={c.title} className={`reveal reveal-delay-${(i % 2) + 1}`} style={{ padding: "2.25rem" }}>
              <span style={{ display: "block", marginBottom: "1rem" }}>{ICONS[i]}</span>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 600, letterSpacing: "-0.02em", marginBottom: "0.65rem" }}>
                {c.title}
              </h3>
              <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.7, fontWeight: 300 }}>{c.description}</p>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
