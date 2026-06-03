import { Link } from "react-router-dom";
import { MagBtn } from "../ui/MagBtn";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="section" style={{ borderTop: "1px solid var(--border)", textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(59,130,246,0.12), transparent 70%)",
        pointerEvents: "none",
      }} />
      <div className="section-inner reveal" style={{ position: "relative" }}>
        <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>Get Started</p>
        <h2 className="section-title" style={{ marginBottom: "1rem", maxWidth: 640, margin: "0 auto 1rem" }}>
          Ready to build intelligent systems that scale?
        </h2>
        <p className="section-sub" style={{ margin: "0 auto 2.5rem", textAlign: "center" }}>
          Let's discuss your specific challenges and how our research-backed approach can accelerate your AI transformation timeline.
        </p>
        <Link to="/discuss">
          <MagBtn style={{
            padding: "1rem 2.5rem", borderRadius: 10, fontSize: 15, fontWeight: 500,
            background: "linear-gradient(135deg,rgba(59,130,246,0.95),rgba(99,102,241,0.95))",
            color: "#fff", border: "none",
            boxShadow: "0 0 32px rgba(59,130,246,0.32)",
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
          }}>
            Schedule a Strategic Session
            <ArrowRight size={15} strokeWidth={2.5} />
          </MagBtn>
        </Link>
        <p style={{ fontSize: 13, color: "var(--text3)", marginTop: "1.25rem" }}>
          Initial consultations are complimentary for qualified enterprise clients
        </p>
      </div>
    </section>
  );
}
