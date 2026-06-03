import { Link } from "react-router-dom";
import { MagBtn } from "../ui/MagBtn";
import { CopyBtn } from "../ui/CopyBtn";
import { Package, ArrowRight } from "lucide-react";

export function PipguardBar() {
  return (
    <div style={{
      borderTop: "1px solid var(--border)",
      borderBottom: "1px solid var(--border)",
      background: "var(--bg1)",
      padding: "1rem clamp(1.25rem,4vw,2rem)",
      display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap",
      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.025)",
    }}>
      <span className="eyebrow" style={{ fontSize: 11, display: "flex", alignItems: "center", gap: "0.4rem" }}>
        <Package size={11} strokeWidth={2.5} />
        New · Open Source
      </span>
      <span style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 600 }}>pipguard</span>
      <span style={{ fontSize: 13, color: "var(--text3)", flex: "1 1 200px", fontWeight: 300 }}>
        Scan Python packages before install. Audit exposure. Reduce blast radius for agent workflows.
      </span>
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: "0.75rem",
          background: "var(--bg)", border: "1px solid var(--border)",
          borderRadius: 8, padding: "0.4rem 1rem",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)",
        }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--text2)" }}>
            <span style={{ color: "var(--teal)" }}>pip install</span> pipguard
          </span>
        </div>
        <CopyBtn text="pip install pipguard" label="copy" />
      </div>
      <Link to="/openclaw" style={{ fontSize: 13, color: "var(--blue2)", display: "flex", alignItems: "center", gap: "0.3rem", fontWeight: 500 }}>
        Know More <ArrowRight size={13} strokeWidth={2} />
      </Link>
    </div>
  );
}
