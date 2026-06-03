import { Link } from "react-router-dom";
import { PageLayout } from "../components/layout/PageLayout";
import { GlowCard } from "../components/ui/GlowCard";
import { MagBtn } from "../components/ui/MagBtn";
import { Breadcrumb } from "../components/ui/Primitives";

const SOLUTIONS = [
  {
    tag: "For SMBs",
    path: "/ai-for-smbs",
    title: "AI-Accelerated Operations",
    items: [
      "Automated customer workflows",
      "Intelligent CRM & pipeline systems",
      "Document processing & extraction",
      "4–8 week rapid deployment cycles",
    ],
  },
  {
    tag: "For Enterprises",
    path: "/ai-for-enterprises",
    title: "Enterprise AI Architecture",
    items: [
      "Custom model fine-tuning & deployment",
      "Enterprise data pipelines & RAG",
      "SOC 2 & HIPAA compliant",
      "Dedicated engineering team",
    ],
  },
];

export function SolutionsPage() {
  return (
    <PageLayout
      eyebrow="Solutions"
      title="AI that fits how you operate."
      subtitle="Whether you're a scaling startup or a global enterprise, we architect intelligence systems that grow with your business."
    >
      <div style={{ padding: "0 clamp(1.25rem,4vw,2rem)", marginBottom: "2rem", marginTop: "-1rem" }}>
        <Breadcrumb crumbs={[{ label: "Home", to: "/" }, { label: "Solutions" }]} />
      </div>

      <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        {SOLUTIONS.map((s) => (
          <GlowCard key={s.title} style={{ padding: "2.5rem" }}>
            <span
              style={{
                background: "rgba(59,130,246,0.08)",
                border: "1px solid rgba(59,130,246,0.2)",
                borderRadius: 20,
                padding: "0.25rem 0.75rem",
                fontSize: 12,
                color: "var(--blue2)",
                display: "inline-block",
                marginBottom: "1.25rem",
              }}
            >
              {s.tag}
            </span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", fontWeight: 600, marginBottom: "0.75rem" }}>
              {s.title}
            </h2>
            <ul style={{ listStyle: "none", marginBottom: "2rem" }}>
              {s.items.map((it) => (
                <li key={it} style={{ fontSize: 13.5, color: "var(--text2)", display: "flex", gap: "0.6rem", marginBottom: "0.5rem" }}>
                  <span style={{ color: "var(--teal)" }}>✓</span>
                  {it}
                </li>
              ))}
            </ul>
            <Link to={s.path}>
              <MagBtn style={{ padding: "0.7rem 1.5rem", borderRadius: 8, fontSize: 13.5, background: "var(--text)", color: "var(--bg)", border: "none" }}>
                Learn more →
              </MagBtn>
            </Link>
          </GlowCard>
        ))}
      </div>
    </PageLayout>
  );
}
