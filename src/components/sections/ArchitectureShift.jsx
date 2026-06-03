import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CopyBtn } from "../ui/CopyBtn";

const LEGACY_FULL = `import openai, requests, json, time, logging

API_KEY = "sk-prod-••••••••••••••••••••"  # FIXME
PROMPT = """You are a helpful assistant. Answer: {query}"""

def ask_ai(query, retry=0):
    try:
        history = fetch_all_messages_from_db()  # N+1
        resp = openai.ChatCompletion.create(
            model="gpt-4",
            messages=[{"role":"user","content": PROMPT.format(query=query)}],
            temperature=0.7
        )
        return resp.choices[0].message.content
    except Exception as e:
        if retry < 3:
            time.sleep(2 ** retry)
            return ask_ai(query, retry+1)
        return "Sorry, something went wrong."  # silent failure`;

const ATOMS_FULL = `from atomsai import ContextEngine, AgentOrchestrator, Guardrails

engine = ContextEngine.init(
    model="atoms-enterprise-v2",
    context_budget=8192,
    retrieval="graph-rag",
    compliance=["SOC2","HIPAA"],
    guardrails=Guardrails.STRICT,
    telemetry="otel://collector",
)

agent = AgentOrchestrator(engine=engine)
result = agent.run("Analyze Q3 churn risk across all segments")`;

const LEGACY_LINES = [
  { t: "comment", s: "# Legacy Wrapper — typical AI integration" },
  { t: "blank" },
  { t: "import",  s: "import openai, requests, json, time, logging" },
  { t: "blank" },
  { t: "comment", s: "# Hardcoded keys scattered across repo" },
  { t: "code",    s: 'API_KEY = "sk-prod-••••••••••••••••••••"  # FIXME: move to env' },
  { t: "code",    s: 'PROMPT = """You are a helpful assistant. Answer: {query}"""' },
  { t: "blank" },
  { t: "fn",      s: "def ask_ai(query, retry=0):" },
  { t: "code",    s: "    try:" },
  { t: "code",    s: "        # No context management — full history every call" },
  { t: "code",    s: "        history = fetch_all_messages_from_db()  # 💀 N+1" },
  { t: "code",    s: "        resp = openai.ChatCompletion.create(" },
  { t: "code",    s: '            model="gpt-4",' },
  { t: "code",    s: "            messages=[{\"role\":\"user\",\"content\": PROMPT.format(query=query)}]," },
  { t: "code",    s: "            temperature=0.7  # random, untested" },
  { t: "code",    s: "        )" },
  { t: "code",    s: "        return resp.choices[0].message.content" },
  { t: "code",    s: "    except Exception as e:" },
  { t: "code",    s: "        if retry < 3:  # hope it works eventually" },
  { t: "code",    s: "            time.sleep(2 ** retry)" },
  { t: "code",    s: "            return ask_ai(query, retry+1)" },
  { t: "code",    s: '        return "Sorry, something went wrong."  # silent failure' },
  { t: "blank" },
  { t: "comment", s: "# No observability. No evals. No guardrails. No context budget." },
  { t: "comment", s: "# Hallucinations go undetected. PII leaks silently. Costs spiral." },
];

const ATOMS_LINES = [
  { t: "comment", s: "# AtomsAI Native — production-grade from line one" },
  { t: "blank" },
  { t: "import",  s: "from atomsai import ContextEngine, AgentOrchestrator, Guardrails" },
  { t: "blank" },
  { t: "comment", s: "# Declarative config — all policy, compliance, and routing in one place" },
  { t: "fn",      s: "engine = ContextEngine.init(" },
  { t: "code",    s: '    model="atoms-enterprise-v2",' },
  { t: "code",    s: '    context_budget=8192,           # token-aware, never wasteful' },
  { t: "code",    s: '    retrieval="graph-rag",          # knowledge graph + vector hybrid' },
  { t: "code",    s: '    compliance=["SOC2","HIPAA"],    # enforced at the kernel level' },
  { t: "code",    s: "    guardrails=Guardrails.STRICT,   # PII, hallucination, injection" },
  { t: "code",    s: '    telemetry="otel://collector",   # every token traced & measured' },
  { t: "code",    s: ")" },
  { t: "blank" },
  { t: "comment", s: "# Self-healing agent — retries, SLAs, and circuit breakers built-in" },
  { t: "fn",      s: "agent = AgentOrchestrator(engine=engine)" },
  { t: "blank" },
  { t: "comment", s: "# One call. Structured output. Audit trail. Measured latency." },
  { t: "fn",      s: 'result = agent.run("Analyze Q3 churn risk across all segments")' },
  { t: "blank" },
  { t: "comment", s: "# result.confidence → 0.96  |  result.latency_ms → 214" },
  { t: "comment", s: "# result.audit_id   → 'run_8f3a'  |  result.cost_usd → 0.0041" },
  { t: "comment", s: "# Zero silent failures. Zero hallucinations undetected. Zero surprises." },
];

const TOKEN_COLORS = {
  keyword: "#a78bfa",
  string:  "#86efac",
  number:  "#f59e0b",
  fn_name: "#60a5fa",
  comment: "rgba(120,150,190,0.38)",
  op:      "rgba(200,220,255,0.35)",
  default: "#e2e8f0",
  import_kw: "#a78bfa",
  import_mod: "#60a5fa",
};

function highlight(text, type) {
  if (type === "comment") return [{ color: TOKEN_COLORS.comment, text }];
  if (type === "blank")   return [];
  if (type === "import") {
    return text.split(/\b(from|import|,)\b/g).map((seg, i) => ({
      color: ["from","import"].includes(seg) ? TOKEN_COLORS.import_kw : /^[A-Z]/.test(seg.trim()) ? TOKEN_COLORS.import_mod : TOKEN_COLORS.default,
      text: seg,
    }));
  }

  // Generic tokeniser for code/fn lines
  const segments = [];
  let remaining = text;

  const patterns = [
    { re: /^(#.*)/, color: TOKEN_COLORS.comment },
    { re: /^("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/, color: TOKEN_COLORS.string },
    { re: /^(f"(?:[^"\\]|\\.)*")/, color: TOKEN_COLORS.string },
    { re: /^\b(def|class|return|if|else|for|in|try|except|import|from|True|False|None|raise|with|as|not)\b/, color: TOKEN_COLORS.keyword },
    { re: /^\b([A-Z][A-Za-z0-9_]*(?:\.[a-z_]+)*)\b/, color: TOKEN_COLORS.fn_name },
    { re: /^\b([a-z_][a-zA-Z0-9_]*)\s*(?=\()/, color: TOKEN_COLORS.fn_name },
    { re: /^\b(\d+(?:\.\d+)?)\b/, color: TOKEN_COLORS.number },
    { re: /^([=+\-*/<>!&|,:.])/, color: TOKEN_COLORS.op },
  ];

  while (remaining.length > 0) {
    let matched = false;
    for (const { re, color } of patterns) {
      const m = remaining.match(re);
      if (m) {
        segments.push({ color, text: m[0] });
        remaining = remaining.slice(m[0].length);
        matched = true;
        break;
      }
    }
    if (!matched) {
      const last = segments[segments.length - 1];
      if (last && last.color === TOKEN_COLORS.default) last.text += remaining[0];
      else segments.push({ color: TOKEN_COLORS.default, text: remaining[0] });
      remaining = remaining.slice(1);
    }
  }
  return segments;
}

function CodeBlock({ lines }) {
  return (
    <div style={{ padding: "1.1rem 1.25rem", fontFamily: "var(--font-mono)", fontSize: 12, lineHeight: 1.85, overflowX: "auto", overflowY: "auto", maxHeight: 420 }}>
      {lines.map((line, i) => (
        <div key={i} style={{ display: "flex", gap: "1.1rem", minHeight: line.t === "blank" ? "0.9em" : undefined }}>
          {line.t !== "blank" && (
            <span style={{ color: "rgba(120,150,190,0.18)", userSelect: "none", minWidth: 18, textAlign: "right", flexShrink: 0 }}>
              {i + 1}
            </span>
          )}
          <span>
            {highlight(line.s || "", line.t).map((seg, j) => (
              <span key={j} style={{ color: seg.color }}>{seg.text}</span>
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

export function ArchitectureShift() {
  const [tab, setTab] = useState("legacy");
  const isLegacy = tab === "legacy";

  const TABS = [
    { key: "legacy", label: "Legacy Wrapper Approach", status: "Flaky · High Latency", statusColor: "#ef4444", icon: "⚠" },
    { key: "atoms",  label: "AtomsAI Native System",   status: "Production-Grade · Self-Healing", statusColor: "#34d399", icon: "✓" },
  ];

  return (
    <section className="section" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="section-inner">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start", marginBottom: "2.5rem" }} className="grid-2">
          <div>
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>The Architecture Shift</p>
            <h2 className="section-title" style={{ fontSize: "clamp(1.6rem,3.5vw,2.4rem)", marginBottom: "1rem" }}>
              Buying an AI tool won't make you AI-first.
            </h2>
            <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.75, fontWeight: 300 }}>
              Architecting the operating system will. Most teams wrap GPT-4 in a try/except block and call it a product. See the difference between a fragile wrapper and an enterprise-grade intelligence layer.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem", justifyContent: "center" }}>
            {[
              { label: "Silent hallucinations", legacy: true,  atoms: false },
              { label: "PII leak risk",         legacy: true,  atoms: false },
              { label: "No audit trail",         legacy: true,  atoms: false },
              { label: "Context budget control", legacy: false, atoms: true  },
              { label: "Built-in observability", legacy: false, atoms: true  },
              { label: "Self-healing retries",   legacy: false, atoms: true  },
            ].map((row) => (
              <div key={row.label} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <span style={{ width: 18, height: 18, borderRadius: 4, background: isLegacy ? (row.legacy ? "#ef444420" : "#34d39910") : (row.atoms ? "#34d39920" : "#ef444410"), border: `1px solid ${isLegacy ? (row.legacy ? "#ef4444" : "#34d39940") : (row.atoms ? "#34d399" : "#ef444440")}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: isLegacy ? (row.legacy ? "#ef4444" : "#34d39960") : (row.atoms ? "#34d399" : "#ef444460"), flexShrink: 0, transition: "all 0.25s" }}>
                  {isLegacy ? (row.legacy ? "✗" : "—") : (row.atoms ? "✓" : "✗")}
                </span>
                <span style={{ fontSize: 13, color: "var(--text2)", fontWeight: 300 }}>{row.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Code editor */}
        <div style={{ background: "#050912", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.04)" }}>
          {/* Titlebar */}
          <div style={{ background: "rgba(255,255,255,0.025)", borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "0 0 0 1.1rem", display: "flex", alignItems: "stretch" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", paddingRight: "1rem", borderRight: "1px solid rgba(255,255,255,0.05)" }}>
              {["#ff5f56","#ffbd2e","#27c93f"].map((c) => <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />)}
            </div>
            {/* Tabs */}
            <div style={{ display: "flex", flex: 1 }}>
              {TABS.map(({ key, label, status, statusColor, icon }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  style={{
                    padding: "0.8rem 1.25rem",
                    fontSize: 12.5,
                    fontFamily: "var(--font-mono)",
                    fontWeight: tab === key ? 600 : 400,
                    color: tab === key ? "var(--text)" : "rgba(120,150,190,0.45)",
                    background: "none",
                    border: "none",
                    borderBottom: `2px solid ${tab === key ? statusColor : "transparent"}`,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    transition: "all 0.15s",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span style={{ fontSize: 11, color: tab === key ? statusColor : "rgba(120,150,190,0.3)" }}>{icon}</span>
                  {label}
                </button>
              ))}
            </div>
            {/* Status badge */}
            <div style={{ display: "flex", alignItems: "center", paddingRight: "1rem" }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.12 }}
                  style={{
                    padding: "0.25rem 0.75rem",
                    background: `${TABS.find((t) => t.key === tab).statusColor}15`,
                    border: `1px solid ${TABS.find((t) => t.key === tab).statusColor}40`,
                    borderRadius: 20,
                    fontSize: 10.5,
                    fontWeight: 600,
                    color: TABS.find((t) => t.key === tab).statusColor,
                    fontFamily: "var(--font-mono)",
                    letterSpacing: "0.02em",
                    whiteSpace: "nowrap",
                  }}
                >
                  Status: {TABS.find((t) => t.key === tab).status}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Code content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              <CodeBlock lines={tab === "legacy" ? LEGACY_LINES : ATOMS_LINES} />
            </motion.div>
          </AnimatePresence>

          {/* Bottom bar */}
          <div style={{ background: "rgba(255,255,255,0.02)", borderTop: "1px solid rgba(255,255,255,0.04)", padding: "0.5rem 1.25rem", display: "flex", alignItems: "center", gap: "1.5rem" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "rgba(120,150,190,0.3)" }}>
              {tab === "legacy" ? "legacy_wrapper.py" : "atomsai_init.py"}
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "rgba(120,150,190,0.25)" }}>
              Python 3.11  ·  {tab === "legacy" ? LEGACY_LINES.length : ATOMS_LINES.length} lines
            </span>
            <div style={{ marginLeft: "auto", display: "flex", gap: "1rem", alignItems: "center" }}>
              {tab === "legacy"
                ? [["Latency","~2,400ms","#ef4444"],["Error Rate","~12%","#f59e0b"],["Observability","None","#6b7280"]].map(([k,v,c]) => (
                    <span key={k} style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: c }}>
                      {k}: <strong>{v}</strong>
                    </span>
                  ))
                : [["Latency","<200ms","#34d399"],["Error Rate","~0.03%","#34d399"],["Observability","Full","#60a5fa"]].map(([k,v,c]) => (
                    <span key={k} style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: c }}>
                      {k}: <strong>{v}</strong>
                    </span>
                  ))
              }
              <CopyBtn text={tab === "legacy" ? LEGACY_FULL : ATOMS_FULL} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
