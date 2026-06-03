import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GlowCard } from "../components/ui/GlowCard";
import { MagBtn } from "../components/ui/MagBtn";
import { Breadcrumb, Tip } from "../components/ui/Primitives";
import { Zap, Activity, BarChart2, Layers, ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
};

const FAIL_REASONS = [
  { label: "Traditional", items: ["Months of planning and requirements gathering", "Disconnect between demos and production reality", "Edge cases discovered too late in the process", "Change management as an afterthought"], color: "#ef4444" },
  { label: "Our Solution", items: ["Engineers embedded in your operations from day one", "Real-world testing with actual data and workflows", "Edge case discovery and handling built into the process", "Continuous optimization and user adoption support"], color: "#14b8a6" },
];

const PHASES = [
  {
    num: "01",
    title: "Forward-Deployed Intelligence",
    color: "#3b82f6",
    body: "Our engineers embed inside your operations for deep discovery. We shadow your team, map every workflow, uncover hidden dependencies, and codify the tribal knowledge that breaks most AI implementations.",
    deliverables: [
      "Complete workflow mapping and dependency analysis",
      "Edge case documentation and business rules capture",
      "Integration architecture design and feasibility assessment",
      "Custom implementation roadmap with clear milestones",
    ],
  },
  {
    num: "02",
    title: "Graph RAG & Context Engineering Architecture",
    color: "#a78bfa",
    body: "We design compound AI systems with advanced context engineering that think like your domain experts. Agentic AI with retrieval-augmented generation, multimodal processing, and neural architecture search optimization.",
    deliverables: [
      "Graph RAG implementation with knowledge graph design",
      "Context engineering optimization and prompt engineering strategy",
      "Vector embedding architecture with model governance framework",
      "Multimodal AI integration specifications with edge AI capabilities",
    ],
  },
  {
    num: "03",
    title: "Agentic AI Production Deployment",
    color: "#14b8a6",
    body: "Rapid development with enterprise quality. We build, test, and deploy compound AI systems with AI observability that handle real-world complexity from day one, with fine-tuning and RLHF optimization built-in.",
    deliverables: [
      "Fully integrated agentic AI systems with AI observability",
      "Automated testing pipelines with chain-of-thought validation",
      "User training for prompt engineering and AI interaction",
      "Performance optimization with federated learning and continuous model governance",
    ],
  },
  {
    num: "04",
    title: "Continuous Intelligence Evolution",
    color: "#34d399",
    body: "AI systems that learn and improve. We implement feedback loops, performance monitoring, and continuous optimization that makes your systems smarter over time.",
    deliverables: [
      "Automated performance monitoring and alerting",
      "Continuous model retraining and optimization",
      "Advanced analytics and business intelligence dashboards",
      "Ongoing support and system enhancement programs",
    ],
  },
];

const OUTCOMES = [
  { Icon: Zap,        title: "Implementation Speed",       body: "Deploy production-ready AI systems in weeks, not months. Our forward-deployed approach eliminates the back-and-forth that delays traditional implementations." },
  { Icon: Activity,   title: "Operational Excellence",     body: "AI systems that handle exceptions gracefully. When edge cases arise, the system adapts intelligently rather than breaking or requiring manual intervention." },
  { Icon: BarChart2,  title: "Measurable ROI",             body: "Every AI system includes built-in analytics and ROI tracking. You see exactly how intelligence transforms your operations — and your bottom line." },
  { Icon: Layers,     title: "Future-Proof Architecture",  body: "Extensible systems designed for growth. As your business evolves, your AI capabilities scale seamlessly without requiring complete rebuilds." },
];

export function ImplementationPage() {
  return (
    <div className="page-enter" style={{ paddingTop: 0 }}>

      {/* Hero */}
      <section style={{ padding: "5rem clamp(1.25rem,4vw,2rem) 4rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div aria-hidden style={{ position: "absolute", top: "10%", left: "50%", transform: "translateX(-50%)", width: "min(600px,90vw)", height: 340, background: "radial-gradient(ellipse,rgba(59,130,246,0.13),transparent 70%)", filter: "blur(50px)", pointerEvents: "none" }} />
        <div className="section-inner" style={{ position: "relative" }}>
          <Breadcrumb crumbs={[{ label: "Home", to: "/" }, { label: "Implementation" }]} />
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: "1rem" }}>
            Implementation
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.07 }}
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.4rem,6vw,4rem)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05, marginBottom: "1.25rem", maxWidth: 820, margin: "0 auto 1.25rem" }}
          >
            Integration is the product.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.13 }}
            style={{ fontSize: "clamp(1rem,2vw,1.1rem)", color: "var(--text2)", maxWidth: 620, lineHeight: 1.75, fontWeight: 300, margin: "0 auto 1rem" }}
          >
            When every company can ship the same AI primitives, what you build is no longer your moat. How you integrate, embed, and operate becomes the moat.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            style={{ fontSize: 15, color: "var(--blue2)", fontWeight: 600, marginBottom: "2.5rem" }}
          >
            Implementation depth becomes the moat.
          </motion.p>
        </div>
      </section>

      {/* Why AI Fails */}
      <section className="section" style={{ borderTop: "1px solid var(--border)", background: "var(--bg1)" }}>
        <div className="section-inner">
          <motion.header variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Why Enterprise AI Projects Fail</p>
            <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>The problem isn't the technology.</h2>
            <p className="section-sub" style={{ margin: "0 auto", textAlign: "center" }}>
              Most AI implementations fail because of integration complexity, edge cases, and organizational change management.
            </p>
          </motion.header>
          <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1.5rem" }}>
            {FAIL_REASONS.map((side, i) => (
              <motion.div key={side.label} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <GlowCard style={{ padding: "2rem", borderTop: `2px solid ${side.color}` }}>
                  <p style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 700, color: side.color, marginBottom: "1.25rem" }}>
                    {side.label === "Traditional" ? "✗ " : "✓ "}{side.label}
                  </p>
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {side.items.map((item) => (
                      <li key={item} style={{ display: "flex", gap: "0.65rem", fontSize: 14, color: "var(--text2)", fontWeight: 300 }}>
                        <span style={{ color: side.color, flexShrink: 0 }}>{side.label === "Traditional" ? "✗" : "✓"}</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Phase Methodology */}
      <section className="section" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="section-inner">
          <motion.header variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ marginBottom: "3rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Our Four-Phase Implementation Methodology</p>
            <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>A proven approach that delivers.</h2>
            <p className="section-sub">Faster than traditional consulting, with higher success rates and immediate value.</p>
          </motion.header>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {PHASES.map((phase, i) => (
              <motion.div key={phase.num} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }}>
                <GlowCard style={{ padding: "2.25rem", borderLeft: `3px solid ${phase.color}` }}>
                  <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "2rem", alignItems: "start" }}>
                    <div>
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: phase.color, fontWeight: 600, display: "block", marginBottom: "0.25rem" }}>Phase {phase.num}</span>
                      <div style={{ width: 42, height: 42, borderRadius: "50%", background: `${phase.color}22`, border: `1px solid ${phase.color}55`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, color: phase.color, fontWeight: 700 }}>{phase.num}</span>
                      </div>
                    </div>
                    <div>
                      <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "0.65rem" }}>{phase.title}</h3>
                      <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.7, fontWeight: 300, marginBottom: "1.25rem" }}>{phase.body}</p>
                      <p style={{ fontSize: 12, fontWeight: 600, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.75rem" }}>Key Deliverables</p>
                      <ul style={{ listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "0.5rem" }}>
                        {phase.deliverables.map((d) => (
                          <li key={d} style={{ display: "flex", gap: "0.5rem", fontSize: 13.5, color: "var(--text2)", fontWeight: 300 }}>
                            <span style={{ color: phase.color, flexShrink: 0 }}>→</span>{d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Shadow-the-User */}
      <section className="section" style={{ borderTop: "1px solid var(--border)", background: "var(--bg1)" }}>
        <div className="section-inner">
          <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "3rem", alignItems: "center" }}>
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="eyebrow" style={{ marginBottom: "0.6rem" }}>Shadow-the-User Discovery</p>
              <h2 className="section-title" style={{ marginBottom: "1.25rem" }}>We embed inside your team first.</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {[
                  "We begin every engagement embedding inside your team. Mapping every step, tool, hand-off, and exception that keeps your process running.",
                  "We document the unspoken tribal knowledge. \"Jane from AP manually fixes invoices that fail OCR on Fridays.\" The hidden dependencies your product team never sees.",
                  "We surface latent rules that would break automation: \"VIP customers jump the queue if their last CSAT is less than 4.\"",
                ].map((text, i) => (
                  <motion.p key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.7, fontWeight: 300 }}>
                    {text}
                  </motion.p>
                ))}
              </div>
            </motion.div>
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
              <GlowCard style={{ padding: "2rem" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {[
                    { icon: "◈", text: "Every quirk becomes a configurable parameter." },
                    { icon: "◎", text: "Every exception becomes an opportunity for intelligence." },
                  ].map((item) => (
                    <div key={item.text} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                      <span style={{ color: "var(--blue2)", fontSize: 18, flexShrink: 0 }}>{item.icon}</span>
                      <p style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, lineHeight: 1.4 }}>{item.text}</p>
                    </div>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="section" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="section-inner">
          <motion.header variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Implementation Outcomes That Matter</p>
            <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>We measure success by business impact.</h2>
            <p className="section-sub" style={{ margin: "0 auto", textAlign: "center" }}>
              Every implementation delivers measurable value from day one.
            </p>
          </motion.header>
          <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1rem" }}>
            {OUTCOMES.map((o, i) => (
              <motion.div key={o.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <GlowCard style={{ padding: "2rem", height: "100%" }}>
                  <o.Icon size={22} color="var(--blue2)" strokeWidth={1.5} style={{ display: "block", marginBottom: "1rem" }} />
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 600, marginBottom: "0.6rem" }}>{o.title}</h3>
                  <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.7, fontWeight: 300 }}>{o.body}</p>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ borderTop: "1px solid var(--border)", textAlign: "center", background: "linear-gradient(to bottom, var(--bg), var(--bg1))" }}>
        <div className="section-inner reveal">
          <motion.p
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.1rem,2.5vw,1.35rem)", fontWeight: 700, color: "var(--text2)", marginBottom: "0.4rem" }}
          >
            Speed-to-value over everything else.
          </motion.p>
          <motion.p
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}
            style={{ fontSize: 13.5, color: "var(--text3)", fontWeight: 300, marginBottom: "2.5rem" }}
          >
            Rapid implementation. Measurable outcomes. AI systems that become more valuable every quarter. This is how enterprise transformation should work.
          </motion.p>
          <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>Start Your Implementation</h2>
          <p className="section-sub" style={{ margin: "0 auto 2rem", textAlign: "center" }}>
            Discovery workshop • Implementation roadmap • ROI projections
          </p>
          <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", justifyContent: "center" }}>
            <Link to="/discuss">
              <MagBtn style={{ padding: "0.85rem 2.25rem", borderRadius: 10, fontSize: 14, fontWeight: 500, background: "linear-gradient(135deg,rgba(59,130,246,0.95),rgba(99,102,241,0.95))", color: "#fff", border: "none", boxShadow: "0 0 28px rgba(59,130,246,0.3)" }}>
                Start Your Implementation
              </MagBtn>
            </Link>
            <Link to="/ai-for-smbs">
              <MagBtn style={{ padding: "0.85rem 2.25rem", borderRadius: 10, fontSize: 14, background: "transparent", color: "var(--text)", border: "1px solid var(--border-hover)" }}>
                AI for SMBs
              </MagBtn>
            </Link>
            <Link to="/ai-for-enterprises">
              <MagBtn style={{ padding: "0.85rem 2.25rem", borderRadius: 10, fontSize: 14, background: "transparent", color: "var(--text)", border: "1px solid var(--border-hover)" }}>
                AI for Enterprises
              </MagBtn>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
