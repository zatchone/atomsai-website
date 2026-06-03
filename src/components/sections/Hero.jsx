import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HERO } from "../../data/homeContent";
import { MagBtn } from "../ui/MagBtn";
import { Shield, ChevronRight, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section style={{
      minHeight: "100vh",
      display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
      textAlign: "center",
      padding: "calc(var(--header-h) + 36px + 2rem) clamp(1.25rem,4vw,2rem) 3rem",
      position: "relative", overflow: "visible",
    }}>
      <GridOverlay />
      <RadialGlow />

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{
          display: "inline-flex", alignItems: "center", gap: "0.5rem",
          background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)",
          borderRadius: 20, padding: "0.35rem 1rem", marginBottom: "2rem",
          fontSize: 12, fontWeight: 500, color: "var(--blue2)",
          letterSpacing: "0.08em", textTransform: "uppercase",
        }}
      >
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--blue)", animation: "pulse 2s infinite" }} />
        {HERO.eyebrow}
      </motion.div>

      <h1
        className="reveal reveal-delay-1"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2.5rem,7vw,5.5rem)",
          fontWeight: 800, lineHeight: 1.02, letterSpacing: "-0.04em",
          marginBottom: "1.5rem", maxWidth: 920,
        }}
      >
        Your business moves<br />
        at the speed of your <span className="shimmer-text">systems.</span>
      </h1>

      <p
        className="reveal reveal-delay-2"
        style={{ fontSize: "clamp(1rem,2vw,1.15rem)", color: "var(--text2)", maxWidth: 580, lineHeight: 1.75, fontWeight: 300, marginBottom: "2.5rem" }}
      >
        {HERO.subhead}
      </p>

      <div className="reveal reveal-delay-3" style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "2.5rem" }}>
        <Link to="/ai-for-smbs">
          <MagBtn style={{ padding: "0.85rem 2rem", borderRadius: 10, fontSize: 14, fontWeight: 500, background: "var(--text)", color: "var(--bg)", border: "none", display: "flex", alignItems: "center", gap: "0.4rem" }}>
            AI for SMBs <ArrowRight size={14} strokeWidth={2.5} />
          </MagBtn>
        </Link>
        <Link to="/ai-for-enterprises">
          <MagBtn style={{ padding: "0.85rem 2rem", borderRadius: 10, fontSize: 14, background: "transparent", color: "var(--text)", border: "1px solid var(--border-hover)" }}>
            AI for Enterprises
          </MagBtn>
        </Link>
        <Link to="/research" style={{ padding: "0.85rem 1.5rem", fontSize: 14, color: "var(--text2)", display: "flex", alignItems: "center", gap: "0.3rem" }}>
          Explore Research <ChevronRight size={14} strokeWidth={2} />
        </Link>
      </div>

      <div className="reveal reveal-delay-4" style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center", fontSize: 12.5, color: "var(--text3)" }}>
        <Shield size={14} color="var(--text3)" strokeWidth={1.5} />
        <span>Security-first by design:</span>
        {HERO.badges.map((b) => (
          <span key={b} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--border)", borderRadius: 20, padding: "0.2rem 0.75rem", color: "var(--text2)", fontSize: 12, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)" }}>
            {b}
          </span>
        ))}
      </div>

      <ScrollHint />
    </section>
  );
}

function GridOverlay() {
  return (
    <div aria-hidden style={{
      position: "absolute", inset: 0,
      backgroundImage: "linear-gradient(rgba(59,130,246,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(59,130,246,0.04) 1px,transparent 1px)",
      backgroundSize: "60px 60px",
      maskImage: "radial-gradient(ellipse 80% 70% at 50% 40%,black 30%,transparent 100%)",
      WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 40%,black 30%,transparent 100%)",
      pointerEvents: "none",
    }} />
  );
}

function RadialGlow() {
  return (
    <div aria-hidden style={{
      position: "absolute", top: "18%", left: "50%", transform: "translateX(-50%)",
      width: "min(600px,90vw)", height: 400,
      background: "radial-gradient(ellipse,rgba(59,130,246,0.13) 0%,rgba(99,102,241,0.055) 40%,transparent 70%)",
      filter: "blur(40px)", pointerEvents: "none",
    }} />
  );
}

function ScrollHint() {
  return (
    <div className="hide-mobile" style={{
      position: "absolute", bottom: "2.5rem", left: "50%", transform: "translateX(-50%)",
      display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem",
    }}>
      <span style={{ fontSize: 11, color: "var(--text3)", letterSpacing: "0.1em", textTransform: "uppercase" }}>scroll</span>
      <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom,var(--blue2),transparent)", animation: "scrollPulse 2s ease-in-out infinite" }} />
    </div>
  );
}
