import { PageLayout } from "../components/layout/PageLayout";
import { GlowCard } from "../components/ui/GlowCard";
import { Breadcrumb } from "../components/ui/Primitives";

const ITEMS = [
  { tag: "RAG", name: "Enterprise RAG Stack", body: "Production-ready retrieval-augmented generation with hybrid search, re-ranking, and observability." },
  { tag: "Agents", name: "Autonomous Agent Framework", body: "Multi-agent orchestration with tool use, memory management, and failure recovery for production." },
  { tag: "Eval", name: "AI Evaluation Suite", body: "End-to-end model evaluation. Define metrics, run evals, track regressions across every deployment." },
  { tag: "Data", name: "Intelligent ETL Pipeline", body: "AI-powered data transformation and enrichment handling unstructured inputs and enterprise formats." },
];

export function AcceleratorsPage() {
  return (
    <PageLayout
      eyebrow="Accelerators"
      title="Production-ready AI, faster."
      subtitle="Pre-built, battle-tested components that compress months of development into days."
    >
      <div style={{ padding: "0 clamp(1.25rem,4vw,2rem)", marginBottom: "2rem", marginTop: "-1rem" }}>
        <Breadcrumb crumbs={[{ label: "Home", to: "/" }, { label: "Accelerators" }]} />
      </div>

      <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1rem" }}>
        {ITEMS.map((c) => (
          <GlowCard key={c.name} style={{ padding: "2rem" }}>
            <span className="eyebrow" style={{ fontSize: 11, display: "inline-block", marginBottom: "0.9rem", padding: "0.2rem 0.65rem", background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 20 }}>
              {c.tag}
            </span>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, marginBottom: "0.5rem" }}>{c.name}</h3>
            <p style={{ fontSize: 13.5, color: "var(--text2)", lineHeight: 1.6, fontWeight: 300 }}>{c.body}</p>
          </GlowCard>
        ))}
      </div>
    </PageLayout>
  );
}
