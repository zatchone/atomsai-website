import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare, Database, Cpu, FileSearch, Network, Shield,
  Bot, GitMerge, Zap, RefreshCw,
} from "lucide-react";
import { CopyBtn } from "../ui/CopyBtn";

const PIPELINES = {
  support: {
    label: "Support Automation",
    color: "#14b8a6",
    glowRgb: "20,184,166",
    input:  { Icon: MessageSquare, label: "Inbound Ticket",   sub: "Zendesk / Intercom" },
    nodes: [
      { Icon: FileSearch, label: "Intent Detection", sub: "NLP Classifier" },
      { Icon: Cpu,        label: "AtomsAI Core",     sub: "Context Engine", isCore: true },
      { Icon: Database,   label: "KB RAG Search",    sub: "Vector Retrieval" },
    ],
    output: {
      lines: [
        { type: "info",    text: "→ Ticket ingested: #TK-4821 [priority: HIGH]" },
        { type: "log",     text: "→ Intent classified: billing_dispute (0.97 conf)" },
        { type: "log",     text: "→ RAG query: 3 context chunks retrieved (42ms)" },
        { type: "success", text: "→ Draft reply generated — 94% CSAT predicted" },
        { type: "success", text: "→ Auto-routed to Tier-2 billing queue" },
        { type: "metric",  text: "  p99 latency: 187ms  |  PII redacted: true" },
      ],
    },
  },
  data: {
    label: "Data Infrastructure",
    color: "#3b82f6",
    glowRgb: "59,130,246",
    input:  { Icon: Database, label: "Raw Data Sources", sub: "CRM · ERP · Warehouse" },
    nodes: [
      { Icon: Network,    label: "ETL Connector",  sub: "Schema Mapping" },
      { Icon: Cpu,        label: "AtomsAI Core",   sub: "Context Engine", isCore: true },
      { Icon: GitMerge,   label: "Graph RAG",      sub: "Knowledge Graph" },
    ],
    output: {
      lines: [
        { type: "info",    text: "→ Connector init: Salesforce + Snowflake + PG" },
        { type: "log",     text: "→ Schema mapped: 14 entities, 203 fields" },
        { type: "log",     text: "→ Knowledge graph built: 8,402 nodes linked" },
        { type: "success", text: "→ RAG index warm — semantic search active" },
        { type: "success", text: "→ Pipeline health: 100%  |  SLA: OK" },
        { type: "metric",  text: "  Throughput: 12,400 rec/s  |  Governed: true" },
      ],
    },
  },
  api: {
    label: "API Core",
    color: "#a78bfa",
    glowRgb: "167,139,250",
    input:  { Icon: Zap, label: "API Gateway", sub: "REST · gRPC · WebSocket" },
    nodes: [
      { Icon: Shield, label: "Auth & Guardrails",    sub: "Policy Engine" },
      { Icon: Cpu,    label: "AtomsAI Core",          sub: "Context Engine", isCore: true },
      { Icon: Bot,    label: "Agent Orchestrator",    sub: "Multi-Agent FSM" },
    ],
    output: {
      lines: [
        { type: "info",    text: "→ Request authenticated: Bearer ey••••••••jxZ" },
        { type: "log",     text: "→ Guardrails: PII scan OK  |  Rate limit: OK" },
        { type: "log",     text: "→ Agent spawned: research_agent_v2 (thread: a1f9)" },
        { type: "success", text: "→ Tool calls: 3 executed in parallel (94ms)" },
        { type: "success", text: "→ Response streamed — 99.97% uptime rolling" },
        { type: "metric",  text: "  p99 latency: 112ms  |  Cost: $0.0004/req" },
      ],
    },
  },
};

const LINE_COLORS = {
  info:    "rgba(96,165,250,0.9)",
  log:     "rgba(180,200,230,0.58)",
  success: "rgba(52,211,153,0.9)",
  metric:  "rgba(167,139,250,0.8)",
};

const AMBIENT_NODES = [
  { x: 8,  y: 15 }, { x: 25, y: 72 }, { x: 50, y: 20 }, { x: 78, y: 60 },
  { x: 90, y: 88 }, { x: 38, y: 45 }, { x: 62, y: 85 }, { x: 15, y: 50 },
  { x: 85, y: 30 }, { x: 55, y: 55 }, { x: 30, y: 90 }, { x: 70, y: 10 },
];
const AMBIENT_EDGES = [
  [0,2],[2,9],[9,3],[3,4],[4,6],[6,9],[9,5],[5,7],[7,0],[2,8],[8,3],[1,5],[5,6],[11,2],[11,8],
];

function AmbientGrid({ color, active }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", opacity: active ? 0.11 : 0.035, transition: "opacity 0.4s" }}>
      {AMBIENT_EDGES.map(([a, b], i) => (
        <line key={i} x1={AMBIENT_NODES[a].x} y1={AMBIENT_NODES[a].y} x2={AMBIENT_NODES[b].x} y2={AMBIENT_NODES[b].y} stroke={color} strokeWidth="0.4" />
      ))}
      {AMBIENT_NODES.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r="0.8" fill={color} />
      ))}
    </svg>
  );
}

function DataPacket({ color, delay, active }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div key={delay}
          initial={{ left: "5%", opacity: 0 }}
          animate={{ left: "95%", opacity: [0, 1, 1, 0] }}
          exit={{ opacity: 0 }}
          transition={{ delay, duration: 0.9, ease: "easeInOut" }}
          style={{ position: "absolute", top: "50%", marginTop: -4, width: 8, height: 8, borderRadius: "50%", background: color, boxShadow: `0 0 10px ${color}, 0 0 20px ${color}60`, zIndex: 10 }}
        />
      )}
    </AnimatePresence>
  );
}

/* Build the terminal output string for copy */
function buildOutputText(pipeline) {
  return pipeline.output.lines.map((l) => l.text).join("\n");
}

export function AgenticPipelineSimulator() {
  const [active, setActive] = useState("support");
  const [running, setRunning] = useState(false);
  const [visibleLines, setVisibleLines] = useState([]);
  const [nodesActive, setNodesActive] = useState([false, false, false]);
  const [edgesActive, setEdgesActive] = useState([false, false, false, false]);
  const [packetsKey, setPacketsKey] = useState(0);
  const [accentColor, setAccentColor] = useState("#14b8a6");
  const timerRefs = useRef([]);
  const sectionRef = useRef(null);

  const pipeline = PIPELINES[active];

  const clearTimers = () => { timerRefs.current.forEach(clearTimeout); timerRefs.current = []; };

  const run = (key) => {
    clearTimers();
    setRunning(true);
    setVisibleLines([]);
    setNodesActive([false, false, false]);
    setEdgesActive([false, false, false, false]);
    setPacketsKey((k) => k + 1);
    setAccentColor(PIPELINES[key].color);

    const t = (fn, ms) => { const id = setTimeout(fn, ms); timerRefs.current.push(id); };
    t(() => setEdgesActive([true, false, false, false]), 100);
    t(() => setNodesActive([true, false, false]), 200);
    t(() => setEdgesActive([true, true, false, false]), 380);
    t(() => setNodesActive([true, true, false]), 480);
    t(() => setEdgesActive([true, true, true, false]), 660);
    t(() => setNodesActive([true, true, true]), 760);
    t(() => setEdgesActive([true, true, true, true]), 940);
    PIPELINES[key].output.lines.forEach((line, i) => {
      t(() => setVisibleLines((prev) => [...prev, line]), 1100 + i * 130);
    });
    t(() => setRunning(false), 1100 + PIPELINES[key].output.lines.length * 130 + 200);
  };

  const handleSelect = (key) => {
    if (key === active && running) return;
    setActive(key);
    run(key);
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { run("support"); io.disconnect(); } },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => { io.disconnect(); clearTimers(); };
  }, []); // eslint-disable-line

  return (
    <section ref={sectionRef} className="section" style={{ borderTop: "1px solid var(--border)", background: "var(--bg1)", position: "relative", overflow: "hidden" }}>
      {/* Ambient accent glow — color transitions with pipeline state (150ms) */}
      <motion.div
        aria-hidden
        animate={{ background: `radial-gradient(ellipse 70% 60% at 50% 50%, rgba(${pipeline.glowRgb},0.065) 0%, transparent 70%)` }}
        transition={{ duration: 0.15, ease: "easeOut" }}
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }}
      />

      <div className="section-inner" style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", marginBottom: "2.5rem" }}>
          <div>
            <p className="eyebrow" style={{ marginBottom: "0.4rem" }}>Live Sandbox</p>
            <h2 className="section-title" style={{ fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>Enterprise System Sandbox</h2>
            <p style={{ fontSize: 13.5, color: "var(--text3)", marginTop: "0.4rem" }}>
              Click a pipeline to watch data flow through the AtomsAI context engine in real-time.
            </p>
          </div>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {Object.entries(PIPELINES).map(([key, p]) => (
              <button key={key} type="button" onClick={() => handleSelect(key)}
                style={{
                  padding: "0.55rem 1.15rem", borderRadius: 8, fontSize: 13,
                  fontWeight: active === key ? 600 : 400,
                  background: active === key ? `${p.color}18` : "var(--surface)",
                  color: active === key ? p.color : "var(--text2)",
                  border: `1px solid ${active === key ? p.color : "var(--border)"}`,
                  cursor: "pointer",
                  transition: "all 150ms ease",
                  boxShadow: active === key ? `0 0 12px ${p.color}22` : "inset 0 1px 0 rgba(255,255,255,0.04)",
                }}>
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }} className="grid-2">
          {/* Node Graph panel */}
          <div style={{
            background: "var(--bg2)", border: `1px solid rgba(${pipeline.glowRgb},0.18)`, borderRadius: 16,
            padding: "2rem 1.5rem", position: "relative", overflow: "hidden",
            transition: "border-color 150ms ease",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)",
          }}>
            <AmbientGrid color={pipeline.color} active={nodesActive[1]} />
            <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(59,130,246,0.022) 1px,transparent 1px),linear-gradient(90deg,rgba(59,130,246,0.022) 1px,transparent 1px)", backgroundSize: "28px 28px", borderRadius: 16, pointerEvents: "none" }} />

            <motion.div aria-hidden
              animate={{ opacity: nodesActive[1] ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              style={{ position: "absolute", top: -40, right: -40, width: 160, height: 160, borderRadius: "50%", background: `radial-gradient(circle, ${pipeline.color}18, transparent 70%)`, pointerEvents: "none" }}
            />

            <p style={{ fontSize: 11, fontWeight: 600, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "1.75rem", position: "relative" }}>
              Pipeline: {pipeline.label}
            </p>

            <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
              <div style={{ position: "absolute", left: 0, right: 0, top: "50%", height: 2, background: "var(--border)", marginTop: -1, zIndex: 0 }} />
              <motion.div
                animate={{ width: nodesActive[2] ? "100%" : nodesActive[1] ? "66%" : nodesActive[0] ? "33%" : "0%" }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                style={{ position: "absolute", left: 0, top: "50%", height: 2, marginTop: -1, background: `linear-gradient(90deg, ${pipeline.color}60, ${pipeline.color})`, boxShadow: `0 0 6px ${pipeline.color}50`, zIndex: 1 }}
              />
              <div style={{ position: "absolute", left: 0, right: 0, top: "50%", zIndex: 5 }}>
                {[0, 1, 2].map((i) => (
                  <DataPacket key={`${packetsKey}-${i}`} color={pipeline.color} delay={0.15 + i * 0.55} active={edgesActive[0]} />
                ))}
              </div>

              <PipelineNode IconComp={pipeline.input.Icon} label={pipeline.input.label} sub={pipeline.input.sub} color={pipeline.color} active isInput />
              {pipeline.nodes.map((node, i) => (
                <PipelineNode key={node.label} IconComp={node.Icon} label={node.label} sub={node.sub} color={pipeline.color} active={nodesActive[i]} isCore={node.isCore} />
              ))}
            </div>

            <div style={{ marginTop: "1.75rem", position: "relative", display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div style={{
                width: 7, height: 7, borderRadius: "50%",
                background: running ? "#f59e0b" : nodesActive[2] ? "#34d399" : "var(--text3)",
                boxShadow: running ? "0 0 8px #f59e0b" : nodesActive[2] ? "0 0 8px #34d399" : "none",
                transition: "all 0.3s", animation: running ? "pulse 1s infinite" : "none",
              }} />
              <span style={{ fontSize: 11.5, color: "var(--text3)", fontFamily: "var(--font-mono)" }}>
                {running ? "processing..." : nodesActive[2] ? `pipeline complete — ${pipeline.output.lines.length} events` : "idle"}
              </span>
              <div style={{ marginLeft: "auto", display: "flex", gap: "0.4rem" }}>
                {["#ff5f56", "#ffbd2e", "#27c93f"].map((c) => <div key={c} style={{ width: 8, height: 8, borderRadius: "50%", background: c, opacity: 0.6 }} />)}
              </div>
            </div>
          </div>

          {/* Terminal Output */}
          <div style={{
            background: "#030712", border: `1px solid rgba(${pipeline.glowRgb},0.14)`, borderRadius: 16,
            overflow: "hidden", display: "flex", flexDirection: "column",
            transition: "border-color 150ms ease",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.025)",
          }}>
            <div style={{ background: "#050a14", borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "0.7rem 1.1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              {["#ff5f56", "#ffbd2e", "#27c93f"].map((c) => <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />)}
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--text3)", marginLeft: "0.5rem" }}>atomsai-engine — output stream</span>
              <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <div style={{
                  width: 6, height: 6, borderRadius: "50%",
                  background: running ? "#f59e0b" : "#34d399",
                  boxShadow: `0 0 6px ${running ? "#f59e0b" : "#34d399"}`,
                  animation: running ? "pulse 0.8s infinite" : "none",
                }} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: running ? "#f59e0b" : "#34d399" }}>
                  {running ? "RUNNING" : "READY"}
                </span>
                <CopyBtn text={buildOutputText(pipeline)} label="copy log" />
              </div>
            </div>

            <div style={{ padding: "1.25rem", fontFamily: "var(--font-mono)", fontSize: 12.5, lineHeight: 1.9, flex: 1, minHeight: 220, overflowY: "auto" }}>
              <div style={{ color: "rgba(120,150,190,0.32)", marginBottom: "0.5rem" }}>{`# AtomsAI Pipeline — ${pipeline.label}`}</div>
              <AnimatePresence>
                {visibleLines.map((line, i) => (
                  <motion.div key={`${active}-${i}`} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.12 }} style={{ color: LINE_COLORS[line.type] }}>
                    {line.text}
                  </motion.div>
                ))}
              </AnimatePresence>
              {running && (
                <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.5 }} style={{ color: pipeline.color }}>█</motion.span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PipelineNode({ IconComp, label, sub, color, active, isCore }) {
  return (
    <motion.div
      animate={active ? { scale: 1, opacity: 1 } : { scale: 0.88, opacity: 0.28 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem", zIndex: 2, flexShrink: 0 }}
    >
      <div style={{
        width: isCore ? 64 : 52, height: isCore ? 64 : 52,
        borderRadius: isCore ? 14 : 12,
        background: active ? (isCore ? `linear-gradient(135deg,${color}32,${color}14)` : `${color}16`) : "var(--bg2)",
        border: `${isCore ? 2 : 1}px solid ${active ? color : "var(--border)"}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: active && isCore ? `0 0 24px ${color}40` : active ? `0 0 10px ${color}22` : "none",
        transition: "all 150ms ease",
        position: "relative",
      }}>
        {IconComp && <IconComp size={isCore ? 22 : 18} color={active ? color : "var(--text3)"} strokeWidth={1.5} style={{ transition: "color 150ms" }} />}
        {isCore && active && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            style={{ position: "absolute", inset: -4, borderRadius: 18, border: `1px solid ${color}40`, borderTopColor: color }}
          />
        )}
      </div>
      <span style={{ fontSize: 9.5, fontWeight: 600, color: active ? "var(--text)" : "var(--text3)", textAlign: "center", lineHeight: 1.3, maxWidth: 60 }}>{label}</span>
      <span style={{ fontSize: 8.5, color: "var(--text3)", textAlign: "center", maxWidth: 60 }}>{sub}</span>
    </motion.div>
  );
}
