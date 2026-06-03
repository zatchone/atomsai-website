import { WHY_CHOOSE } from "../../data/homeContent";
import { GlowCard } from "../ui/GlowCard";
import { SectionHeading } from "../ui/SectionHeading";
import { Users, Network, Lock, BarChart2, Unlock, Clock } from "lucide-react";

const ICONS = [
  <Users     size={18} color="var(--blue2)"  strokeWidth={1.5} />,
  <Network   size={18} color="var(--teal)"   strokeWidth={1.5} />,
  <Lock      size={18} color="var(--purple)" strokeWidth={1.5} />,
  <BarChart2 size={18} color="var(--amber)"  strokeWidth={1.5} />,
  <Unlock    size={18} color="var(--green)"  strokeWidth={1.5} />,
  <Clock     size={18} color="var(--blue2)"  strokeWidth={1.5} />,
];

export function WhyChoose() {
  return (
    <section className="section" style={{ borderTop: "1px solid var(--border)", background: "var(--bg1)" }}>
      <div className="section-inner">
        <SectionHeading
          eyebrow="Enterprise"
          title="Why Enterprise Leaders Choose AtomsAI"
          subtitle="When enterprise transformation budgets are measured in tens of millions, execution risk is the only risk that matters."
        />
        <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1rem" }}>
          {WHY_CHOOSE.map((item, i) => (
            <GlowCard key={item.title} className={`reveal reveal-delay-${(i % 3) + 1}`} style={{ padding: "1.75rem" }}>
              <span style={{ display: "flex", marginBottom: "0.85rem" }}>{ICONS[i]}</span>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, marginBottom: "0.5rem", letterSpacing: "-0.015em" }}>
                {item.title}
              </h3>
              <p style={{ fontSize: 13.5, color: "var(--text2)", lineHeight: 1.65, fontWeight: 300 }}>{item.description}</p>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
