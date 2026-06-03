import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlowCard } from "../ui/GlowCard";
import { CopyBtn } from "../ui/Primitives";
import { Terminal, Zap } from "lucide-react";

const MOCK_LOGS = [
  "initialized context engine @ thread-0x4a2f",
  "model: atoms-enterprise-v2 loaded (params: 89B)",
  "graph rag index loaded: 2.4M vectors indexed",
  "guardrails: [PII_DETECT, HALLUCINATION_GUARD, INJECTION_BLOCK] initialized",
  "observability: otel collector connected (latency: 12ms)",
  "system leverage: 8.4x multiplier active",
  "context budget: 8192 tokens (92% available)",
  "compliance mode: SOC2_HIPAA_ENABLED",
  "agentic threads: 12 worker pools initialized",
  "retrieval mode: graph-rag hybrid search active",
];

const PIPELINE_NODES = [
  { id: "input", label: "User Input", icon: "→", color: "#3b82f6" },
  { id: "context", label: "Context Retrieval", icon: "◎", color: "#14b8a6" },
  { id: "reasoning", label: "Chain-of-Thought", icon: "⟲", color: "#a78bfa" },
  { id: "guardrails", label: "Guardrails Check", icon: "🔒", color: "#f59e0b" },
  { id: "output", label: "Structured Output", icon: "✓", color: "#34d399" },
];

const INFRASTRUCTURE_LOGS = {
  input: [
    "request_id: req_8f3a2k1d9e4c5b",
    "user_id: org_premium_tier_1",
    "query_type: agentic_analysis",
    "payload_size: 2.4KB",
    "timestamp: 2024-01-15T14:23:18.921Z",
  ],
  context: [
    "graph_rag_query_initiated",
    "knowledge_graph_traversal: 3 hops max",
    "vector_search_top_k: 12 chunks",
    "context_retrieval_latency: 31ms",
    "chunks_scored: 47, selected: 12",
    "context_size_bytes: 18,432",
    "context_compression: 1.2x lossless",
  ],
  reasoning: [
    "chain_of_thought_prompt_injected",
    "model_forward_pass_initiated",
    "token_stream_begun",
    "reasoning_depth: 5 steps",
    "intermediate_thoughts_logged",
    "confidence_tracking: enabled",
    "model_latency: 187ms",
    "tokens_generated: 1,243",
  ],
  guardrails: [
    "pii_detection_scan_active",
    "result: 0 PII entities detected",
    "hallucination_guard_active",
    "result: confidence_threshold_met (0.96)",
    "injection_attack_check_active",
    "result: no malicious patterns",
    "all_guardrails_passed",
  ],
  output: [
    "output_structure_validation_passed",
    "audit_id: run_8f3a2k1d9e4c5b",
    "total_latency: 241ms",
    "cost_estimate: $0.0087",
    "confidence_score: 0.962",
    "tokens_used: input_1247 + output_1243 = 2490",
    "response_ready_for_transmission",
  ],
};

function LogLine({ text, index }) {
  return (
    <motion.div
      key={index}
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.04, duration: 0.2 }}
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        lineHeight: 1.6,
        color: text.includes("passed") || text.includes("ready")
          ? "#34d399"
          : text.includes("error") || text.includes("failed")
          ? "#ef4444"
          : text.includes("latency") || text.includes("ms")
          ? "#60a5fa"
          : text.includes("audit") || text.includes("_id")
          ? "#a78bfa"
          : "rgba(180,200,235,0.65)",
        display: "block",
      }}
    >
      <span style={{ color: "rgba(120,150,190,0.25)", marginRight: "0.8rem" }}>›</span>
      {text}
    </motion.div>
  );
}

function TerminalWindow({ logs }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div
      ref={scrollRef}
      style={{
        background: "#050912",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 12,
        padding: "1rem",
        maxHeight: 320,
        overflowY: "auto",
        overflowX: "hidden",
      }}
    >
      {logs.map((log, i) => (
        <LogLine key={i} text={log} index={i} />
      ))}
    </div>
  );
}

export function DeveloperTerminal() {
  const [activePipeline, setActivePipeline] = useState("input");
  const [currentLogs, setCurrentLogs] = useState(MOCK_LOGS);
  const [streaming, setStreaming] = useState(false);

  const handleNodeClick = (nodeId) => {
    if (streaming) return;
    setActivePipeline(nodeId);
    setStreaming(true);
    setCurrentLogs([]);

    const logs = INFRASTRUCTURE_LOGS[nodeId] || [];
    let delay = 0;

    logs.forEach((log, i) => {
      setTimeout(() => {
        setCurrentLogs((prev) => [...prev, log]);
      }, delay);
      delay += 80 + Math.random() * 40;
    });

    setTimeout(() => {
      setStreaming(false);
    }, delay);
  };

  const buildCommand = `from atomsai import AgentOrchestrator, ContextEngine

engine = ContextEngine.init(
  model="atoms-enterprise-v2",
  compliance=["SOC2", "HIPAA"],
  guardrails="strict",
  telemetry="enabled"
)

agent = AgentOrchestrator(engine=engine)
result = agent.run("Analyze Q3 churn signals")

print(f"Latency: \${result.latency_ms}ms")
print(f"Confidence: \${result.confidence}")
print(f"Cost: \${result.cost_usd}")`;

  return (
    <section className="section" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="section-inner">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start" }} className="grid-2">
          {/* Left: Copy */}
          <div>
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Developer Experience</p>
            <h2 className="section-title" style={{ fontSize: "clamp(1.6rem,3.5vw,2.4rem)", marginBottom: "1rem" }}>
              Observable infrastructure.
            </h2>
            <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.75, fontWeight: 300, marginBottom: "2rem" }}>
              Every call is fully observable. Click any pipeline stage to see the infrastructure logs, latencies, and decision traces. Transparency builds confidence.
            </p>

            {/* Pipeline nodes */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginBottom: "2rem" }}>
              {PIPELINE_NODES.map((node) => (
                <motion.button
                  key={node.id}
                  type="button"
                  onClick={() => handleNodeClick(node.id)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    padding: "0.75rem 1rem",
                    background: activePipeline === node.id ? `${node.color}18` : "rgba(255,255,255,0.02)",
                    border: `1px solid ${activePipeline === node.id ? `${node.color}60` : "rgba(255,255,255,0.06)"}`,
                    borderRadius: 10,
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    cursor: streaming ? "wait" : "pointer",
                    fontFamily: "var(--font-mono)",
                    fontSize: 13,
                    fontWeight: activePipeline === node.id ? 600 : 400,
                    color: activePipeline === node.id ? node.color : "var(--text2)",
                    transition: "all 150ms ease",
                    textAlign: "left",
                  }}
                >
                  <span style={{ fontSize: 14, opacity: 0.7 }}>{node.icon}</span>
                  {node.label}
                  {activePipeline === node.id && streaming && (
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                      style={{ marginLeft: "auto", display: "flex", fontSize: 10 }}
                    >
                      ⟳
                    </motion.span>
                  )}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Right: Terminal */}
          <div>
            <GlowCard style={{ padding: "1.5rem", marginBottom: "1rem" }}>
              {/* Terminal header */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem", paddingBottom: "0.75rem", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <Terminal size={14} color="#60a5fa" strokeWidth={2} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text3)", fontWeight: 600, textTransform: "uppercase" }}>
                  Pipeline: {PIPELINE_NODES.find((n) => n.id === activePipeline)?.label}
                </span>
              </div>
              <TerminalWindow logs={currentLogs} />
              <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem", justifyContent: "flex-end" }}>
                <CopyBtn text={currentLogs.join("\n")} label="Copy Logs" style={{ fontSize: 11 }} />
              </div>
            </GlowCard>

            {/* Code block */}
            <GlowCard style={{ padding: "1.25rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem", paddingBottom: "0.75rem", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <Zap size={14} color="#34d399" strokeWidth={2} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--text3)", fontWeight: 600, textTransform: "uppercase" }}>
                  Quick Start
                </span>
              </div>
              <pre
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10.5,
                  lineHeight: 1.5,
                  color: "rgba(180,200,235,0.8)",
                  overflow: "auto",
                  maxHeight: 180,
                }}
              >
                {buildCommand}
              </pre>
              <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem" }}>
                <CopyBtn text={buildCommand} label="Copy Code" style={{ fontSize: 11 }} />
              </div>
            </GlowCard>
          </div>
        </div>
      </div>
    </section>
  );
}
