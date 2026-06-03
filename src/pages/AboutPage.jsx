import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GlowCard } from "../components/ui/GlowCard";
import { MagBtn } from "../components/ui/MagBtn";
import { Breadcrumb } from "../components/ui/Primitives";
import { Layers, Users2, Target, Zap, ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
};

const DIFFERENTIATORS = [
  { Icon: Layers,  title: "Services as Software",               body: "We don't build tools that assist workflows — we build intelligent systems that become the workflow. AI that replaces entire operational processes, not just accelerates them." },
  { Icon: Users2,  title: "Forward-Deployed Engineering",       body: "Our engineers embed in your operations implementing Graph RAG architectures, optimizing context engineering pipelines, and deploying agentic AI systems. We build multimodal intelligence that thinks like your domain experts with vector embedding precision." },
  { Icon: Target,  title: "Production-First Philosophy",        body: "Every breakthrough starts with a real enterprise problem. We don't theorize in labs — we solve, measure, and scale in production environments handling millions of operations." },
  { Icon: Zap,     title: "Implementation Velocity",            body: "While others plan for quarters, we deliver in weeks. Rapid prototyping, immediate value delivery, and continuous optimization that compounds competitive advantages." },
];

const STATS = [
  { value: "100+", label: "Tech Partnerships", sub: "With leading technology companies" },
  { value: "Top VCs", label: "Backed by", sub: "Sequoia, Eight Roads & Base10" },
  { value: "Global", label: "Support", sub: "Teams across US, India, Poland & Australia" },
];

const ROLES = [
  ["AI Researchers", "Deep Learning Specialists", "Applied AI Practitioners", "Machine Learning Engineers", "Research Scientists"],
  ["Forward-Deployed Engineers", "Production AI Engineers", "Systems Integration Experts", "DevOps Specialists", "Solution Architects"],
  ["System Thinkers & Enablers", "Enterprise Architects", "Business Transformation Leads", "Process Optimization Experts", "Change Management Specialists"],
  ["Applied AI Experts", "Implementation Specialists", "Domain Experts", "Automation Engineers", "Intelligence Platform Builders"],
];

export function AboutPage() {
  return (
    <div className="page-enter" style={{ paddingTop: 0 }}>

      {/* Hero */}
      <section style={{ padding: "5rem clamp(1.25rem,4vw,2rem) 4rem", position: "relative", overflow: "hidden" }}>
        <div aria-hidden style={{ position: "absolute", top: "5%", left: "50%", transform: "translateX(-50%)", width: "min(600px,90vw)", height: 320, background: "radial-gradient(ellipse,rgba(59,130,246,0.13),transparent 70%)", filter: "blur(50px)", pointerEvents: "none" }} />
        <div className="section-inner" style={{ position: "relative" }}>
          <Breadcrumb crumbs={[{ label: "Home", to: "/" }, { label: "About" }]} />
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: "1rem" }}>
            About AtomsAI
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.07 }}
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.2rem,5.5vw,3.75rem)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.07, marginBottom: "1.5rem", maxWidth: 820 }}
          >
            Why We Built AtomsAI
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.13 }} style={{ maxWidth: 680 }}>
            <p style={{ fontSize: 15, color: "var(--text2)", lineHeight: 1.8, fontWeight: 300, marginBottom: "1.25rem" }}>
              From our experience powering billions of conversations, automation actions, and AI-driven workflows across enterprise systems, we learned something important: neither consulting nor products alone solve the real problem.
            </p>
            <p style={{ fontSize: 15, color: "var(--text2)", lineHeight: 1.8, fontWeight: 300, marginBottom: "1.25rem" }}>
              Traditional consulting moves too slowly. Off-the-shelf AI products don't understand your specific operations. What enterprises need is something in between — intelligent systems that are custom-built for their unique workflows, but delivered with the speed and precision of software.
            </p>
            <p style={{ fontSize: 16, color: "var(--text)", fontWeight: 500, lineHeight: 1.6 }}>
              That's why we built AtomsAI. <span style={{ color: "var(--blue2)" }}>Services as Software for the AI era.</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="section" style={{ borderTop: "1px solid var(--border)", background: "var(--bg1)" }}>
        <div className="section-inner">
          <motion.header variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ marginBottom: "3rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>What Makes Us Different</p>
            <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>While others sell AI tools, we architect intelligent systems.</h2>
            <p className="section-sub">The difference isn't just technical — it's transformational.</p>
          </motion.header>
          <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "1rem" }}>
            {DIFFERENTIATORS.map((d, i) => (
              <motion.div key={d.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <GlowCard style={{ padding: "2rem", height: "100%" }}>
                  <d.Icon size={22} color="var(--blue2)" strokeWidth={1.5} style={{ display: "block", marginBottom: "1rem" }} />
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 600, marginBottom: "0.6rem", letterSpacing: "-0.02em" }}>{d.title}</h3>
                  <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.7, fontWeight: 300 }}>{d.body}</p>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="section-inner">
          <motion.header variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Elite Minds, Diverse Expertise</p>
            <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>When you're transforming mission-critical operations,</h2>
            <p className="section-sub" style={{ margin: "0 auto", textAlign: "center" }}>
              you need people with deep expertise across AI research, system architecture, and enterprise transformation.
            </p>
          </motion.header>

          <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1rem", marginBottom: "3rem" }}>
            {STATS.map((s, i) => (
              <motion.div key={s.label} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <GlowCard style={{ padding: "2rem", textAlign: "center" }}>
                  <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem,3vw,2rem)", fontWeight: 800, color: "var(--blue2)", marginBottom: "0.4rem" }}>{s.value}</p>
                  <p style={{ fontSize: 13, fontWeight: 600, marginBottom: "0.3rem" }}>{s.label}</p>
                  <p style={{ fontSize: 12.5, color: "var(--text3)", fontWeight: 300 }}>{s.sub}</p>
                </GlowCard>
              </motion.div>
            ))}
          </div>

          {/* Roles scrolling grid */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "0.5rem" }}>
              {ROLES.flat().map((role, i) => (
                <motion.div
                  key={role}
                  custom={i % 8}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  style={{
                    padding: "0.6rem 1rem",
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    fontSize: 13,
                    color: "var(--text2)",
                    fontWeight: 300,
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--blue2)", flexShrink: 0 }} />
                  {role}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Belief */}
      <section className="section" style={{ borderTop: "1px solid var(--border)", background: "var(--bg1)" }}>
        <div className="section-inner">
          <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "3rem", alignItems: "start" }}>
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="eyebrow" style={{ marginBottom: "0.6rem" }}>Our Belief</p>
              <h2 className="section-title" style={{ marginBottom: "1.25rem", fontSize: "clamp(1.5rem,3vw,2.2rem)" }}>We move like lightning.</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.8, fontWeight: 300 }}>
                  Traditional consulting moves like bureaucracy. We move like lightning. AI doesn't just make us faster — it makes us better. When you architect intelligence correctly, speed becomes a natural outcome.
                </p>
                <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.8, fontWeight: 300 }}>
                  Here's what others miss: AI performance depends entirely on how you stitch context, data, and processes together. Enterprise AI isn't about impressive demos with clean sample data. It's about handling your actual messy workflows, idiosyncratic data structures, and domain-specific operations that make your business unique.
                </p>
              </div>
            </motion.div>
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}>
              <p className="eyebrow" style={{ marginBottom: "0.6rem" }}>Engineering Philosophy</p>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.2rem,2.5vw,1.6rem)", fontWeight: 700, marginBottom: "1.25rem", letterSpacing: "-0.02em" }}>Production AI systems aren't built on hype.</h3>
              <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.8, fontWeight: 300, marginBottom: "1rem" }}>
                They're built on rigorous engineering principles, proper evaluation frameworks, and deep understanding of both the technology and your specific domain challenges.
              </p>
              <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.8, fontWeight: 300, marginBottom: "1.5rem" }}>
                We believe in first-principles thinking over pattern matching. Structured approaches over improvisation. Architecture decisions that scale over using the latest trending tool for everything.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {["Implementation depth becomes the moat.", "Speed-to-value over everything else."].map((line) => (
                  <p key={line} style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 700, color: "var(--blue2)" }}>{line}</p>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ borderTop: "1px solid var(--border)", textAlign: "center", background: "linear-gradient(to bottom, var(--bg), var(--bg1))" }}>
        <div className="section-inner">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>Ready to work with the best?</h2>
            <p className="section-sub" style={{ margin: "0 auto 0.5rem", textAlign: "center" }}>
              When your business transformation can't wait for committees and consensus,
            </p>
            <p className="section-sub" style={{ margin: "0 auto 2.5rem", textAlign: "center" }}>
              you need architects who deliver intelligence.
            </p>
            <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", justifyContent: "center" }}>
              <Link to="/discuss">
                <MagBtn style={{ padding: "0.85rem 2.25rem", borderRadius: 10, fontSize: 14, fontWeight: 500, background: "linear-gradient(135deg,rgba(59,130,246,0.95),rgba(99,102,241,0.95))", color: "#fff", border: "none", boxShadow: "0 0 28px rgba(59,130,246,0.3)" }}>
                  Start Your Transformation
                </MagBtn>
              </Link>
              <Link to="/careers">
                <MagBtn style={{ padding: "0.85rem 2.25rem", borderRadius: 10, fontSize: 14, background: "transparent", color: "var(--text)", border: "1px solid var(--border-hover)" }}>
                  Join Our Team
                </MagBtn>
              </Link>
            </div>
            <p style={{ fontSize: 12, color: "var(--text3)", marginTop: "1rem" }}>AI for SMBs • AI for Enterprises • Strategic consultation • Custom architecture • Elite implementation</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
