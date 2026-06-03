import { Link } from "react-router-dom";
import { Cpu, Zap, Shield, Globe, ArrowUpRight } from "lucide-react";

const FOOTER_COLS = [
  {
    heading: "Solutions",
    links: [
      { label: "AI for SMBs",        path: "/ai-for-smbs" },
      { label: "AI for Enterprises", path: "/ai-for-enterprises" },
      { label: "Process Catalog",    path: "/process-catalog" },
      { label: "OpenClaw",           path: "/openclaw" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About",          path: "/about" },
      { label: "Research",       path: "/research" },
      { label: "Implementation", path: "/implementation" },
      { label: "Careers",        path: "/careers", highlight: true },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", path: "/privacy" },
      { label: "Terms of Service", path: "/terms" },
    ],
  },
];

const TRUST_BADGES = [
  { Icon: Shield,  label: "SOC 2 Type II" },
  { Icon: Shield,  label: "HIPAA" },
  { Icon: Globe,   label: "Global Infrastructure" },
  { Icon: Zap,     label: "99.9% Uptime SLA" },
];

export function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border)",
      background: "#030712",
      position: "relative",
      zIndex: 1,
      overflow: "hidden",
    }}>
      {/* Ambient glow */}
      <div aria-hidden style={{
        position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "60%", height: 180,
        background: "radial-gradient(ellipse, rgba(59,130,246,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Main footer grid */}
      <div style={{
        maxWidth: 1280, margin: "0 auto",
        padding: "3rem clamp(1rem,3vw,2rem) 2rem",
        display: "grid",
        gridTemplateColumns: "2fr 1fr 1fr 1fr",
        gap: "3rem",
        position: "relative",
      }}>
        {/* Brand column */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
            <div style={{ width: 26, height: 26, borderRadius: "50%", border: "1.5px solid rgba(255,255,255,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--blue2)" }} />
            </div>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, letterSpacing: "-0.03em" }}>AtomsAI</span>
          </div>
          <p style={{ fontSize: 13, color: "var(--text3)", lineHeight: 1.7, maxWidth: 260, fontWeight: 300, marginBottom: "1.5rem" }}>
            Services as Software for the AI era. We architect the operating systems that define intelligent enterprises.
          </p>
          {/* Trust badges */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {TRUST_BADGES.map(({ Icon, label }) => (
              <span key={label} style={{ display: "flex", alignItems: "center", gap: "0.35rem", padding: "0.25rem 0.7rem", background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)", borderRadius: 20, fontSize: 11.5, color: "var(--text3)" }}>
                <Icon size={10} strokeWidth={2} />
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Nav columns */}
        {FOOTER_COLS.map((col) => (
          <div key={col.heading}>
            <p style={{ fontSize: 11, fontWeight: 600, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "1rem" }}>
              {col.heading}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {col.links.map(({ label, path, highlight }) => (
                <Link
                  key={label} to={path}
                  style={{
                    fontSize: 13.5,
                    color: highlight ? "var(--blue2)" : "var(--text3)",
                    fontWeight: highlight ? 500 : 300,
                    display: "flex", alignItems: "center", gap: "0.3rem",
                    transition: "color 150ms ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = highlight ? "var(--blue)" : "var(--text2)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = highlight ? "var(--blue2)" : "var(--text3)")}
                >
                  {highlight && <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--blue2)", flexShrink: 0 }} />}
                  {label}
                  {highlight && <ArrowUpRight size={11} strokeWidth={2} style={{ opacity: 0.6 }} />}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div style={{
        maxWidth: 1280, margin: "0 auto",
        padding: "1.25rem clamp(1rem,3vw,2rem)",
        borderTop: "1px solid var(--border)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        flexWrap: "wrap", gap: "0.75rem",
      }}>
        <p style={{ fontSize: 12, color: "var(--text3)" }}>© 2026 AtomsAI · SaaS Labs US, Inc · San Francisco, CA</p>
        <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34d399", boxShadow: "0 0 6px #34d399", animation: "pulse-dot 2s infinite" }} />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "#34d399", letterSpacing: "0.08em" }}>ALL SYSTEMS OPERATIONAL</span>
        </div>
      </div>

      <style>{`@media(max-width:900px){footer .footer-grid{grid-template-columns:1fr 1fr !important;}}`}</style>
    </footer>
  );
}
