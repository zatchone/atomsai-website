import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

function randomBetween(a, b) {
  return (Math.random() * (b - a) + a).toFixed(2);
}

function useTickingValue(base, variance, decimals, interval) {
  const [val, setVal] = useState(base);
  useEffect(() => {
    const id = setInterval(() => {
      const v = base + (Math.random() - 0.5) * variance;
      setVal(parseFloat(v.toFixed(decimals)));
    }, interval);
    return () => clearInterval(id);
  }, [base, variance, decimals, interval]);
  return val;
}

const FEED_EVENTS = [
  "Ticket #TK-9821 auto-resolved by Support Agent",
  "Lead scored: 94 — auto-assigned to Enterprise team",
  "Graph RAG query: 3 chunks, latency 31ms",
  "Agent spawned: churn_analysis_v3 (thread 0xb4f1)",
  "Snowflake sync: 12,400 records processed",
  "Guardrails triggered: PII redacted from response",
  "Model retraining checkpoint saved — accuracy: 96.4%",
  "New workflow deployed: invoice_matching_v2",
  "SLA breach predicted → alert dispatched to on-call",
  "Embedding index updated: +841 new vectors",
  "OpenClaw: 3 WhatsApp leads qualified in 90s",
  "Context window optimized — 22% token reduction",
];

export function LiveSystemStatus() {
  const uptime = useTickingValue(99.97, 0.02, 2, 4000);
  const latency = useTickingValue(94, 12, 0, 800);
  const reqps = useTickingValue(2840, 200, 0, 600);
  const accuracy = useTickingValue(96.2, 0.4, 1, 2200);

  const [feedIdx, setFeedIdx] = useState(0);
  const [currentEvent, setCurrentEvent] = useState(FEED_EVENTS[0]);

  useEffect(() => {
    const id = setInterval(() => {
      setFeedIdx((i) => {
        const next = (i + 1) % FEED_EVENTS.length;
        setCurrentEvent(FEED_EVENTS[next]);
        return next;
      });
    }, 2800);
    return () => clearInterval(id);
  }, []);

  const stats = [
    { label: "Uptime", value: `${uptime}%`, color: "#34d399", dot: true },
    { label: "Avg Latency", value: `${latency}ms`, color: "#60a5fa", dot: false },
    { label: "Req/s", value: reqps.toLocaleString(), color: "#a78bfa", dot: false },
    { label: "Model Accuracy", value: `${accuracy}%`, color: "#f59e0b", dot: false },
  ];

  return (
    <div
      style={{
        background: "rgba(5,9,18,0.8)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
        borderTop: "1px solid var(--border)",
        padding: "0 clamp(1rem,3vw,2rem)",
        height: 42,
        display: "flex",
        alignItems: "center",
        gap: "0",
        overflow: "hidden",
        position: "relative",
        zIndex: 2,
      }}
    >
      {/* Live badge */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", flexShrink: 0, paddingRight: "1.25rem", borderRight: "1px solid var(--border)", marginRight: "1.25rem" }}>
        <motion.div
          animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
          transition={{ repeat: Infinity, duration: 1.4 }}
          style={{ width: 6, height: 6, borderRadius: "50%", background: "#34d399", boxShadow: "0 0 6px #34d399" }}
        />
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 700, color: "#34d399", textTransform: "uppercase", letterSpacing: "0.1em" }}>
          Live
        </span>
      </div>

      {/* Stats */}
      <div style={{ display: "flex", gap: "1.5rem", flexShrink: 0 }}>
        {stats.map((s) => (
          <div key={s.label} style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <span style={{ fontSize: 10, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.07em" }}>{s.label}</span>
            <motion.span
              key={s.value}
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
              style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, fontWeight: 700, color: s.color }}
            >
              {s.value}
            </motion.span>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div style={{ width: 1, height: 20, background: "var(--border)", margin: "0 1.25rem", flexShrink: 0 }} />

      {/* Event feed */}
      <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
        <AnimatePresence mode="wait">
          <motion.span
            key={currentEvent}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.22 }}
            style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "rgba(180,200,230,0.5)", whiteSpace: "nowrap", display: "block" }}
          >
            → {currentEvent}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Timestamp */}
      <div style={{ flexShrink: 0, paddingLeft: "1rem" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--text3)" }}>
          {new Date().toISOString().slice(11, 19)} UTC
        </span>
      </div>
    </div>
  );
}
