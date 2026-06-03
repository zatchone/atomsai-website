import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GlowCard } from "../components/ui/GlowCard";
import { MagBtn } from "../components/ui/MagBtn";
import { Breadcrumb, Tip, Accordion } from "../components/ui/Primitives";
import {
  Zap, Clock, Target, Lock,
  Landmark, Factory, Heart, ShoppingBag,
  Radio, BatteryCharging, ArrowRight,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
};

const PILLARS = [
  { Icon: Zap,    title: "Production-First Research",   body: "Every research breakthrough starts with a real enterprise problem. We don't theorize — we solve, measure, and scale. Our labs are your production environments." },
  { Icon: Clock,  title: "Speed-to-Value Research",     body: "Academic research takes years. We deliver breakthrough implementations in weeks. Our research methodology is designed for business velocity, not publication cycles." },
  { Icon: Target, title: "ROI-Driven Innovation",       body: "Every research project has a business case. We measure success in dollars saved, processes automated, and competitive advantages gained — not just papers published." },
  { Icon: Lock,   title: "Enterprise-Grade Research",   body: "Security, compliance, scalability built into every innovation. Our research breakthroughs work in regulated industries and mission-critical systems from day one." },
];

const RESEARCH_AREAS = [
  {
    category: "Explainability, Auditing & Safety",
    color: "#3b82f6",
    items: [
      { title: "Attention-Level Debuggers for LLM Context Usage", body: "Developing intuitive visual interfaces for understanding which context pieces LLMs attend to, enhancing developer workflows through improved interpretability." },
      { title: "Visualizing the Context Trace of LLM Outputs", body: "Enabling traceability of all inputs that shaped model generation, supporting reproducibility and audit-readiness in AI systems." },
      { title: "Explainability Scores for CE Pipelines", body: "Defining explainability as a measurable trait in context workflows, providing objective benchmarks for CE system design." },
    ],
  },
  {
    category: "Context Management Architectures",
    color: "#14b8a6",
    items: [
      { title: "Declarative Context Configuration for CE Frameworks", body: "Proposing standard declarative schemas to define context composition, improving maintainability and portability of CE systems." },
      { title: "Multi-Agent Memory Fusion for Context Engineering", body: "Enabling memory merging across agents to reduce redundancy and improve task alignment in multi-agent workflows." },
      { title: "Token Budgeting via Context Allocators", body: "Building dynamic schedulers that score and rank context components by relevance, automatically tuning what gets injected at each step." },
    ],
  },
  {
    category: "Cognitive Optimization",
    color: "#a78bfa",
    items: [
      { title: "Measuring Context Quality and Reasoning Emergence", body: "Quantifying the relationship between context attributes and LLM reasoning depth to design reasoning-first context setups." },
    ],
  },
  {
    category: "Prompt Engineering",
    color: "#f59e0b",
    items: [
      { title: "Real-Time Evolution of System Prompts Based on Feedback", body: "Enabling dynamic adaptation of system prompts using feedback loops for self-healing cognitive infrastructure." },
    ],
  },
  {
    category: "Context-Aware Tools",
    color: "#ec4899",
    items: [
      { title: "Designing a Context Compiler", body: "Creating a unified build system that turns declarative CE specs into optimal runtime context blocks." },
    ],
  },
  {
    category: "Advanced AI Architectures",
    color: "#60a5fa",
    items: [
      { title: "Graph RAG for Enterprise Knowledge Systems", body: "Implementing knowledge graph-enhanced retrieval for complex enterprise data with multi-hop reasoning and semantic search capabilities." },
      { title: "Multimodal Context Engineering Pipelines", body: "Optimizing context composition across text, voice, and visual data streams for reliable agentic AI decision-making." },
      { title: "Compound AI System Orchestration", body: "Designing frameworks for multiple specialized AI models working together with vector embedding optimization and neural architecture search." },
    ],
  },
  {
    category: "Services-as-Software Architecture",
    color: "#34d399",
    items: [
      { title: "Agentic AI Systems That Replace Workflows", body: "Researching autonomous AI agent architectures with chain-of-thought reasoning designed to replace human workers entirely, not just accelerate workflows." },
      { title: "Forward-Deployed Engineering as Strategic Assets", body: "Studying implementation methodologies where Graph RAG integration depth and context engineering becomes the competitive moat in AI deployments." },
    ],
  },
  {
    category: "Evaluation and Decay",
    color: "#f97316",
    items: [
      { title: "Measuring Decay Rate of Memory vs Retrieval Sources", body: "Measuring how retrieval and memory accuracy erode over time, implementing freshness scores and self-cleaning policies." },
    ],
  },
];

const INDUSTRIES = [
  { name: "Financial Services", Icon: Landmark,       outcomes: "Faster compliance cycles, improved risk detection, and audit-ready traceability across complex processes." },
  { name: "Manufacturing",      Icon: Factory,        outcomes: "Reduced unplanned downtime, higher yield quality, and safer operations with data-driven interventions." },
  { name: "Healthcare",         Icon: Heart,          outcomes: "More consistent decision support, shorter administrative cycles, and better patient throughput." },
  { name: "Retail & E-commerce",Icon: ShoppingBag,    outcomes: "Personalized recommendations, fewer returns via better context, and smarter inventory placement." },
  { name: "Telecommunications", Icon: Radio,          outcomes: "Proactive issue resolution, lower churn risk through intent signals, and smarter routing." },
  { name: "Energy & Utilities", Icon: BatteryCharging,outcomes: "Predictive maintenance for assets, demand forecasting, and more efficient grid operations." },
];

function AnimatedCounter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return <span ref={ref}>{inView ? value : "—"}</span>;
}

function NodeGraph() {
  const nodes = [
    { x: 50, y: 50, label: "Research", r: 22, color: "#3b82f6" },
    { x: 20, y: 20, label: "RAG", r: 14, color: "#14b8a6" },
    { x: 80, y: 20, label: "Agents", r: 14, color: "#a78bfa" },
    { x: 15, y: 75, label: "Context", r: 14, color: "#f59e0b" },
    { x: 85, y: 75, label: "Eval", r: 14, color: "#ec4899" },
    { x: 50, y: 90, label: "Deploy", r: 14, color: "#34d399" },
  ];
  const edges = [[0,1],[0,2],[0,3],[0,4],[0,5],[1,3],[2,4],[3,5],[4,5]];
  return (
    <svg viewBox="0 0 100 100" style={{ width: "100%", maxWidth: 320, opacity: 0.85 }}>
      {edges.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={nodes[a].x} y1={nodes[a].y}
          x2={nodes[b].x} y2={nodes[b].y}
          stroke="rgba(99,102,241,0.3)" strokeWidth="0.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
        />
      ))}
      {nodes.map((n, i) => (
        <motion.g key={n.label} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 + i * 0.1, type: "spring" }}>
          <circle cx={n.x} cy={n.y} r={n.r} fill={n.color} fillOpacity={0.15} stroke={n.color} strokeWidth={0.8} />
          <text x={n.x} y={n.y + 1} textAnchor="middle" dominantBaseline="middle" fill={n.color} fontSize={n.r > 18 ? 5 : 4} fontWeight="600">{n.label}</text>
        </motion.g>
      ))}
    </svg>
  );
}

export function ResearchPage() {
  return (
    <div className="page-enter" style={{ paddingTop: 0 }}>

      {/* Hero */}
      <section style={{ padding: "5rem clamp(1.25rem,4vw,2rem) 4rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div aria-hidden style={{ position: "absolute", top: "10%", left: "50%", transform: "translateX(-50%)", width: "min(700px,90vw)", height: 400, background: "radial-gradient(ellipse,rgba(99,102,241,0.15),transparent 70%)", filter: "blur(60px)", pointerEvents: "none" }} />
        <div className="section-inner" style={{ position: "relative" }}>
          <Breadcrumb crumbs={[{ label: "Home", to: "/" }, { label: "Research" }]} />
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: "1rem" }}>
            Applied AI Research
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.07 }}
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.4rem,6vw,4rem)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05, marginBottom: "1.5rem", maxWidth: 820, margin: "0 auto 1.5rem" }}
          >
            Your workflows and data are <span className="shimmer-text">where the gold is.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.13 }}
            style={{ fontSize: "clamp(1rem,2vw,1.15rem)", color: "var(--text2)", maxWidth: 620, lineHeight: 1.75, fontWeight: 300, margin: "0 auto 1rem" }}
          >
            While everyone chases the latest AI models, we discover solutions to problems still running on decades-old playbooks. Real innovation happens in the mundane.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            style={{ fontSize: 14, color: "var(--blue2)", fontWeight: 500, marginBottom: "2.5rem" }}
          >
            Applied AI research meets operational reality.
          </motion.p>

          {/* Animated node graph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, duration: 0.7 }}
            style={{ margin: "0 auto", maxWidth: 320 }}
          >
            <NodeGraph />
          </motion.div>
        </div>
      </section>

      {/* Why Trust Our Research */}
      <section className="section" style={{ borderTop: "1px solid var(--border)", background: "var(--bg1)" }}>
        <div className="section-inner">
          <motion.header variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Why Industry Leaders Trust Our Research</p>
            <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>We don't publish papers in ivory towers.</h2>
            <p className="section-sub" style={{ margin: "0 auto", textAlign: "center" }}>
              Every breakthrough gets battle-tested in production systems handling billions of operations.
            </p>
          </motion.header>
          <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1rem" }}>
            {PILLARS.map((p, i) => (
              <motion.div key={p.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <GlowCard style={{ padding: "2rem", height: "100%" }}>
                  <p.Icon size={22} color="var(--blue2)" strokeWidth={1.5} style={{ display: "block", marginBottom: "1rem" }} />
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 600, marginBottom: "0.6rem", letterSpacing: "-0.02em" }}>{p.title}</h3>
                  <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.7, fontWeight: 300 }}>{p.body}</p>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="section" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="section-inner">
          <motion.header variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ marginBottom: "3rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Applied AI Research & Innovation</p>
            <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>Turning operational workflows into intelligent systems.</h2>
          </motion.header>

          <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
            {RESEARCH_AREAS.map((area, ai) => (
              <motion.div
                key={area.category}
                custom={ai}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
                  <div style={{ width: 3, height: 20, background: area.color, borderRadius: 2 }} />
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: area.color }}>{area.category}</h3>
                  <span style={{ fontSize: 11, color: "var(--text3)", fontWeight: 500 }}>Key proposals and outcome focus.</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "0.85rem" }}>
                  {area.items.map((item, ii) => (
                    <motion.div
                      key={item.title}
                      custom={ii}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                    >
                      <GlowCard style={{ padding: "1.5rem", height: "100%", borderLeft: `2px solid ${area.color}` }}>
                        <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: "0.5rem", lineHeight: 1.4 }}>{item.title}</h4>
                        <p style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.65, fontWeight: 300 }}>{item.body}</p>
                      </GlowCard>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section" style={{ borderTop: "1px solid var(--border)", background: "var(--bg1)" }}>
        <div className="section-inner">
          <motion.header variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Research That Transforms Industries</p>
            <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>Innovation isn't in the models.</h2>
            <p className="section-sub" style={{ margin: "0 auto", textAlign: "center" }}>
              It's in the applications that reshape how entire industries operate.
            </p>
          </motion.header>
          <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
            {INDUSTRIES.map((ind, i) => (
              <motion.div key={ind.name} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <GlowCard style={{ padding: "1.75rem", height: "100%" }}>
                  <ind.Icon size={26} color="var(--blue2)" strokeWidth={1.5} style={{ display: "block", marginBottom: "0.75rem" }} />
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 600, marginBottom: "0.6rem" }}>{ind.name}</h3>
                  <p style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.65, fontWeight: 300 }}>
                    <span style={{ color: "var(--text3)", fontWeight: 500 }}>Potential outcomes: </span>{ind.outcomes}
                  </p>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Research Wins */}
      <section className="section" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="section-inner">
          <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "3rem", alignItems: "center" }}>
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="eyebrow" style={{ marginBottom: "0.6rem" }}>Why Our Research Wins in Production</p>
              <h2 className="section-title" style={{ marginBottom: "1.5rem" }}>We eliminate operational waste.</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {[
                  { label: "Zero Vendor Lock-in", body: "Open architectures that integrate with your existing stack" },
                  { label: "Enterprise Security",  body: <><Tip label="System and Organization Controls 2 — data security standard">SOC 2</Tip> Type II, <Tip label="General Data Protection Regulation — EU privacy law">GDPR</Tip>, <Tip label="Health Insurance Portability and Accountability Act — healthcare data privacy">HIPAA</Tip> compliant from day one</> },
                  { label: "Measurable ROI",       body: "Every implementation includes success metrics and KPI tracking" },
                ].map((item, i) => (
                  <motion.div key={item.label} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: "flex", gap: "0.75rem" }}>
                    <span style={{ color: "var(--teal)", fontSize: 16, flexShrink: 0, marginTop: 2 }}>✓</span>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: 14, marginBottom: "0.2rem" }}>{item.label}</p>
                      <p style={{ fontSize: 13, color: "var(--text2)", fontWeight: 300 }}>{item.body}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
              <GlowCard style={{ padding: "2rem" }}>
                <p className="eyebrow" style={{ marginBottom: "1rem" }}>Get Research-Backed Solutions</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", marginBottom: "1.75rem" }}>
                  {[
                    { label: "Immediate Access", body: "Apply cutting-edge research to your operations today" },
                    { label: "Custom Innovation", body: "Dedicated research team for your unique challenges" },
                    { label: "Future-Proof", body: "Continuous research updates keep you ahead of the curve" },
                  ].map((item) => (
                    <div key={item.label} style={{ display: "flex", gap: "0.6rem" }}>
                      <span style={{ color: "var(--blue2)", flexShrink: 0 }}>→</span>
                      <div>
                        <span style={{ fontWeight: 500, fontSize: 13.5 }}>{item.label}: </span>
                        <span style={{ fontSize: 13.5, color: "var(--text2)", fontWeight: 300 }}>{item.body}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                  <Link to="/discuss">
                    <MagBtn style={{ padding: "0.8rem 1.75rem", borderRadius: 9, fontSize: 14, fontWeight: 500, background: "linear-gradient(135deg,rgba(59,130,246,0.95),rgba(99,102,241,0.95))", color: "#fff", border: "none", boxShadow: "0 0 24px rgba(59,130,246,0.25)" }}>
                      Book Strategy Session
                    </MagBtn>
                  </Link>
                  <Link to="/implementation">
                    <MagBtn style={{ padding: "0.8rem 1.75rem", borderRadius: 9, fontSize: 14, background: "transparent", color: "var(--text)", border: "1px solid var(--border-hover)" }}>
                      See Implementation Process
                    </MagBtn>
                  </Link>
                </div>
                <p style={{ fontSize: 11.5, color: "var(--text3)", marginTop: "1rem" }}>
                  Complimentary 90-minute consultation • No sales pitch, just solutions
                </p>
              </GlowCard>
            </motion.div>
          </div>

          {/* Manifesto lines */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ marginTop: "4rem", textAlign: "center", display: "flex", flexDirection: "column", gap: "0.5rem" }}
          >
            {[
              "Most businesses still run on spreadsheets, email chains, and manual processes that haven't changed in decades.",
              "Every broken process. Every manual handoff. Every \"that's just how we do it\" moment.",
              "These aren't just inefficiencies — they're competitive disadvantages costing millions annually.",
            ].map((line, i) => (
              <motion.p key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                style={{ fontSize: i === 2 ? 15 : 14, color: i === 2 ? "var(--text2)" : "var(--text3)", fontWeight: 300, fontStyle: i < 2 ? "italic" : "normal" }}>
                {line}
              </motion.p>
            ))}
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={3} style={{ marginTop: "1.5rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.1rem,2.5vw,1.4rem)", fontWeight: 700 }}>We don't chase AI research trends.</p>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.1rem,2.5vw,1.4rem)", fontWeight: 700, color: "var(--blue2)" }}>We eliminate operational waste.</p>
              <p style={{ fontSize: 14, color: "var(--text3)", marginTop: "0.5rem" }}>Implementation is everything. The gap between AI potential and AI reality is execution. We close that gap.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Explore Accelerators CTA */}
      <section className="section" style={{ borderTop: "1px solid var(--border)", textAlign: "center", background: "linear-gradient(to bottom, var(--bg), var(--bg1))" }}>
        <div className="section-inner reveal">
          <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>Explore Accelerators</h2>
          <p className="section-sub" style={{ margin: "0 auto 2rem", textAlign: "center" }}>
            Pre-built, customizable building blocks that accelerate implementation and reduce risk, turning research into deployable systems faster.
          </p>
          <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", justifyContent: "center" }}>
            <Link to="/process-catalog">
              <MagBtn style={{ padding: "0.85rem 2.25rem", borderRadius: 10, fontSize: 14, fontWeight: 500, background: "linear-gradient(135deg,rgba(59,130,246,0.95),rgba(99,102,241,0.95))", color: "#fff", border: "none", boxShadow: "0 0 28px rgba(59,130,246,0.3)" }}>
                Explore Process Catalog
              </MagBtn>
            </Link>
            <Link to="/implementation">
              <MagBtn style={{ padding: "0.85rem 2.25rem", borderRadius: 10, fontSize: 14, background: "transparent", color: "var(--text)", border: "1px solid var(--border-hover)" }}>
                See Implementation Process
              </MagBtn>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
