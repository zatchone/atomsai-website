import { useState, useEffect, useRef } from "react";
import { motion, animate } from "framer-motion";
import { Zap, GitBranch, Clock } from "lucide-react";

function lerp(a, b, t) { return a + (b - a) * t; }
function norm(val, min, max) { return (val - min) / (max - min); }

function calcMetrics(employees) {
  const t = norm(employees, 10, 5000);
  const multiplier = lerp(2.4, 12, Math.pow(t, 0.55));
  const workflows = Math.round(lerp(3, 480, Math.pow(t, 0.7)));
  const latencyHours = lerp(0.8, 2400, Math.pow(t, 1.1));
  const latency = latencyHours >= 1000
    ? `${(latencyHours / 720).toFixed(1)} mo`
    : latencyHours >= 24
    ? `${(latencyHours / 24).toFixed(1)} days`
    : `${latencyHours.toFixed(1)} hrs`;
  return { multiplier: multiplier.toFixed(1), workflows, latency, latencyRaw: latencyHours };
}

function AnimatedNumber({ value, decimals = 0, duration = 0.4 }) {
  const nodeRef = useRef(null);
  const prevVal = useRef(value);

  useEffect(() => {
    const from = prevVal.current;
    const to = value;
    prevVal.current = to;
    const controls = animate(from, to, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => {
        if (nodeRef.current) {
          nodeRef.current.textContent = decimals > 0 ? v.toFixed(decimals) : Math.round(v).toLocaleString();
        }
      },
    });
    return controls.stop;
  }, [value, decimals, duration]);

  return (
    <span
      ref={nodeRef}
      style={{ fontVariantNumeric: "tabular-nums" }}
    >
      {decimals > 0 ? Number(value).toFixed(decimals) : Number(value).toLocaleString()}
    </span>
  );
}

const TIER_LABELS = [
  { emp: 10, label: "Solo" },
  { emp: 50, label: "Startup" },
  { emp: 250, label: "Scale-up" },
  { emp: 1000, label: "Mid-Market" },
  { emp: 2500, label: "Enterprise" },
  { emp: 5000, label: "Fortune 500" },
];

export function LeverageSlider() {
  const [employees, setEmployees] = useState(250);
  const metrics = calcMetrics(employees);

  const tier = TIER_LABELS.slice().reverse().find((t) => employees >= t.emp) || TIER_LABELS[0];

  const pct = norm(employees, 10, 5000) * 100;

  const multiplierNum = parseFloat(metrics.multiplier);
  const glowColor = multiplierNum < 5 ? "#14b8a6" : multiplierNum < 9 ? "#3b82f6" : "#a78bfa";

  return (
    <section className="section" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="section-inner">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "center" }} className="grid-2">

          {/* Left: copy */}
          <div>
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>ROI Calculator</p>
            <h2 className="section-title" style={{ marginBottom: "1rem", fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>
              Calculate System Leverage
            </h2>
            <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.75, fontWeight: 300, marginBottom: "2rem" }}>
              Drag the slider to model how AtomsAI compounds productivity across your organization. Metrics update in real-time.
            </p>

            {/* Slider */}
            <div style={{ marginBottom: "2rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                <span style={{ fontSize: 13, color: "var(--text3)" }}>Team size</span>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <motion.span
                    key={tier.label}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ fontSize: 11, fontWeight: 600, color: glowColor, textTransform: "uppercase", letterSpacing: "0.08em", padding: "0.15rem 0.6rem", background: `${glowColor}15`, border: `1px solid ${glowColor}40`, borderRadius: 20 }}
                  >
                    {tier.label}
                  </motion.span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 700, color: "var(--text)" }}>
                    <AnimatedNumber value={employees} /> emp
                  </span>
                </div>
              </div>

              {/* Custom slider track */}
              <div style={{ position: "relative", height: 36, display: "flex", alignItems: "center" }}>
                <div style={{ position: "absolute", left: 0, right: 0, height: 4, background: "var(--border)", borderRadius: 2 }} />
                <motion.div
                  style={{ position: "absolute", left: 0, height: 4, background: `linear-gradient(90deg, var(--teal), ${glowColor})`, borderRadius: 2, width: `${pct}%`, boxShadow: `0 0 8px ${glowColor}60`, transition: "width 0.1s, box-shadow 0.3s" }}
                />
                <input
                  type="range"
                  min={10}
                  max={5000}
                  step={10}
                  value={employees}
                  onChange={(e) => setEmployees(Number(e.target.value))}
                  style={{ position: "absolute", inset: 0, width: "100%", opacity: 0, cursor: "pointer", height: 36 }}
                />
                {/* Thumb */}
                <div
                  style={{
                    position: "absolute",
                    left: `calc(${pct}% - 10px)`,
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    background: `linear-gradient(135deg, ${glowColor}, var(--blue))`,
                    border: "2px solid rgba(255,255,255,0.8)",
                    boxShadow: `0 0 12px ${glowColor}80`,
                    transition: "left 0.05s, background 0.3s, box-shadow 0.3s",
                    pointerEvents: "none",
                  }}
                />
              </div>

              {/* Tick marks */}
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.4rem" }}>
                {TIER_LABELS.map((t) => (
                  <span key={t.emp} style={{ fontSize: 9.5, color: employees >= t.emp ? "var(--text3)" : "rgba(120,150,190,0.25)", transition: "color 0.2s", textAlign: "center" }}>
                    {t.emp >= 1000 ? `${t.emp / 1000}k` : t.emp}
                  </span>
                ))}
              </div>
            </div>

            <p style={{ fontSize: 12, color: "var(--text3)", fontStyle: "italic" }}>
              *Estimates based on AtomsAI production deployments. Actual results may vary by workflow complexity.
            </p>
          </div>

          {/* Right: Metric cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <MetricCard
            label="Engineering Leverage Multiplier"
            icon={<Zap size={20} color={glowColor} strokeWidth={1.5} />}
            color={glowColor}
            value={<><AnimatedNumber value={parseFloat(metrics.multiplier)} decimals={1} />x</>}
            sub="vs. baseline team without AI systems"
            bar={norm(parseFloat(metrics.multiplier), 2.4, 12)}
            glowColor={glowColor}
          />
          <MetricCard
            label="Manual Workflows Automated"
            icon={<GitBranch size={20} color="#14b8a6" strokeWidth={1.5} />}
            color="#14b8a6"
            value={<><AnimatedNumber value={metrics.workflows} /> workflows</>}
            sub="processes running autonomously per quarter"
            bar={norm(metrics.workflows, 3, 480)}
            glowColor="#14b8a6"
          />
          <MetricCard
            label="Estimated Latency Saved"
            icon={<Clock size={20} color="#a78bfa" strokeWidth={1.5} />}
            color="#a78bfa"
            value={metrics.latency}
            sub="human wait-time eliminated per quarter"
            bar={Math.min(norm(metrics.latencyRaw, 0.8, 2400), 1)}
            glowColor="#a78bfa"
            static
          />
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricCard({ label, icon, color, value, sub, bar, glowColor, static: isStatic }) {
  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 14,
        padding: "1.4rem 1.6rem",
        position: "relative",
        overflow: "hidden",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)",
        transition: "border-color 150ms ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${glowColor}48`)}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "0.75rem" }}>
        <div>
          <p style={{ fontSize: 11, fontWeight: 600, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.3rem" }}>{label}</p>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.4rem,2.5vw,1.75rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text)", lineHeight: 1 }}>
            {value}
          </p>
        </div>
        <span style={{ opacity: 0.8 }}>{icon}</span>
      </div>
      {/* Progress bar */}
      <div style={{ height: 3, background: "var(--border)", borderRadius: 2, marginBottom: "0.5rem" }}>
        <motion.div
          animate={{ width: `${Math.min(bar * 100, 100)}%` }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          style={{ height: "100%", background: `linear-gradient(90deg, ${glowColor}80, ${glowColor})`, borderRadius: 2, boxShadow: `0 0 6px ${glowColor}60` }}
        />
      </div>
      <p style={{ fontSize: 11.5, color: "var(--text3)", fontWeight: 300 }}>{sub}</p>
      <div aria-hidden style={{ position: "absolute", top: 0, right: 0, width: 80, height: "100%", background: `radial-gradient(ellipse at right center, ${glowColor}08, transparent 70%)`, pointerEvents: "none" }} />
    </div>
  );
}
