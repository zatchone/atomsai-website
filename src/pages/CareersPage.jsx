import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GlowCard } from "../components/ui/GlowCard";
import { MagBtn } from "../components/ui/MagBtn";
import { Breadcrumb } from "../components/ui/Primitives";
import { Zap, BookOpen, Users, Check, ArrowUpRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
};

const WHAT_YOU_BUILD = [
  { title: "Intelligence Layers", body: "Decision engines that learn from every interaction, evolving beyond simple automation into true cognitive partners." },
  { title: "Production AI Systems", body: "End-to-end ML pipelines that handle millions of requests with sub-second latency and 99.9% uptime." },
  { title: "Enterprise Architectures", body: "Scalable systems that integrate seamlessly with existing enterprise infrastructure while transforming how businesses operate." },
  { title: "Research Implementations", body: "Bridge cutting-edge research papers to production reality, solving problems that don't have solutions yet." },
];

const ROLES_LOOKING = [
  {
    title: "Applied AI Engineers",
    desc1: "You think from first principles, prototype rapidly, and understand that neural networks are tools, not magic. You design evaluation frameworks because you know measurement drives improvement.",
    desc2: "You'll architect systems that process terabytes of data, deploy models that make millions of decisions daily, and build the infrastructure that makes AI feel like magic to end users.",
    color: "#3b82f6",
  },
  {
    title: "AI Researchers",
    desc1: "You bridge theory and practice. You've seen research papers fail in production and know why. You build with rigor, not hype.",
    desc2: "You'll publish papers that matter, solve problems that haven't been solved, and turn theoretical breakthroughs into production systems that create billions in value.",
    color: "#a78bfa",
  },
  {
    title: "Systems Architects",
    desc1: "You optimize for the right metrics. You choose tools based on requirements, not trends. You know when NOT to use an LLM.",
    desc2: "You'll design systems that scale from startup to enterprise, handle complexity that breaks most architectures, and create the technical foundations that enable impossible things.",
    color: "#14b8a6",
  },
];

const CULTURE = [
  { Icon: Zap,      title: "Production-First Culture",     body: "Build systems that handle real-world complexity, not just demo scenarios. Every project ships to production." },
  { Icon: BookOpen, title: "Research-Backed Innovation",   body: "Bridge cutting-edge research with practical implementation. Publish papers and deploy systems." },
  { Icon: Users,    title: "World-Class Team",             body: "Work with engineers and researchers who understand both theory and practice at the highest level." },
];

const PERKS = [
  { label: "Equity", body: "Meaningful ownership in the AI revolution" },
  { label: "Learning Budget", body: "Generous annual allowance for conferences, courses, books" },
  { label: "Research Time", body: "20% time for personal research projects" },
  { label: "Hardware", body: "Top-tier equipment, GPUs, whatever you need" },
  { label: "Remote-First", body: "Work from anywhere, quarterly team retreats" },
  { label: "Unlimited PTO", body: "Take the time you need to do your best work" },
  { label: "Publication Support", body: "Conference travel, research resources" },
  { label: "Impact", body: "Your work will be used by millions of people" },
];

export function CareersPage() {
  return (
    <div className="page-enter" style={{ paddingTop: 0 }}>

      {/* Hero */}
      <section style={{ padding: "5rem clamp(1.25rem,4vw,2rem) 4rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div aria-hidden style={{ position: "absolute", top: "10%", left: "50%", transform: "translateX(-50%)", width: "min(600px,90vw)", height: 340, background: "radial-gradient(ellipse,rgba(99,102,241,0.15),transparent 70%)", filter: "blur(50px)", pointerEvents: "none" }} />
        <div className="section-inner" style={{ position: "relative" }}>
          <Breadcrumb crumbs={[{ label: "Home", to: "/" }, { label: "Careers" }]} />
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: "1rem" }}>
            Careers
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.07 }}
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.2rem,5.5vw,3.75rem)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05, marginBottom: "1.25rem", maxWidth: 820, margin: "0 auto 1.25rem" }}
          >
            Join the Future of Applied AI
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.13 }}
            style={{ fontSize: "clamp(1rem,2vw,1.1rem)", color: "var(--text2)", maxWidth: 600, lineHeight: 1.75, fontWeight: 300, margin: "0 auto 1rem" }}
          >
            We're building the operating systems for the next generation of intelligent enterprises.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            style={{ fontSize: 15, color: "var(--blue2)", fontWeight: 600, marginBottom: "2.5rem" }}
          >
            We're not just building AI. We're architecting intelligence.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", justifyContent: "center" }}
          >
            <a href="#apply">
              <MagBtn style={{ padding: "0.85rem 2rem", borderRadius: 10, fontSize: 14, fontWeight: 500, background: "var(--text)", color: "var(--bg)", border: "none" }}>
                Apply Now
              </MagBtn>
            </a>
            <a href="mailto:careers@atomsai.com">
              <MagBtn style={{ padding: "0.85rem 2rem", borderRadius: 10, fontSize: 14, background: "transparent", color: "var(--text)", border: "1px solid var(--border-hover)" }}>
                Ask Questions
              </MagBtn>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Mission statement */}
      <section className="section" style={{ borderTop: "1px solid var(--border)", background: "var(--bg1)" }}>
        <div className="section-inner" style={{ maxWidth: 760 }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              "We're building systems that actually work in production. Not demos. Not prototypes. Real systems that handle messy data, edge cases, and enterprise complexity at scale for growing businesses and industry leaders.",
              "Every line of code we write, every model we deploy, every system we architect becomes part of the foundational infrastructure that will power the next generation of intelligent enterprises. You're not just joining a company — you're helping to define an entire field.",
            ].map((text, i) => (
              <p key={i} style={{ fontSize: 15, color: "var(--text2)", lineHeight: 1.8, fontWeight: 300 }}>{text}</p>
            ))}
          </motion.div>
        </div>
      </section>

      {/* What You'll Build */}
      <section className="section" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="section-inner">
          <motion.header variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ marginBottom: "2.5rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>What You'll Build</p>
          </motion.header>
          <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "1rem" }}>
            {WHAT_YOU_BUILD.map((item, i) => (
              <motion.div key={item.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <GlowCard style={{ padding: "2rem", height: "100%" }}>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 600, marginBottom: "0.6rem" }}>{item.title}</h3>
                  <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.7, fontWeight: 300 }}>{item.body}</p>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We're Looking For */}
      <section className="section" style={{ borderTop: "1px solid var(--border)", background: "var(--bg1)" }}>
        <div className="section-inner">
          <motion.header variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ marginBottom: "3rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Who We're Looking For</p>
            <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>Open Roles</h2>
          </motion.header>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {ROLES_LOOKING.map((role, i) => (
              <motion.div key={role.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <GlowCard style={{ padding: "2.25rem", borderLeft: `3px solid ${role.color}` }}>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, marginBottom: "0.9rem", color: role.color }}>{role.title}</h3>
                  <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.75, fontWeight: 300, marginBottom: "0.75rem" }}>{role.desc1}</p>
                  <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.75, fontWeight: 300 }}>{role.desc2}</p>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="section" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="section-inner">
          <motion.header variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ marginBottom: "2.5rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>The Impact You'll Have</p>
          </motion.header>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              { label: "Transform Industries", body: "Your work will reshape how entire sectors operate, from healthcare to finance to manufacturing." },
              { label: "Define Standards", body: "The patterns you establish will become the blueprints that other teams follow for years." },
              { label: "Solve Impossible Problems", body: "Work on challenges that seem impossible today but will be obvious in retrospect." },
            ].map((item, i) => (
              <motion.div key={item.label} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: "flex", gap: "0.75rem" }}>
                <span style={{ color: "var(--teal)", fontSize: 16, flexShrink: 0, marginTop: 2 }}>→</span>
                <div>
                  <span style={{ fontWeight: 600, fontSize: 15 }}>{item.label}: </span>
                  <span style={{ fontSize: 15, color: "var(--text2)", fontWeight: 300 }}>{item.body}</span>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ marginTop: "2rem", fontSize: 14, color: "var(--text3)", fontStyle: "italic", fontWeight: 300 }}>
            If you build intelligence layers the same way you'd build any mission-critical system — with proper testing, monitoring, and engineering discipline — we should talk.
          </motion.p>
        </div>
      </section>

      {/* Apply */}
      <section id="apply" className="section" style={{ borderTop: "1px solid var(--border)", background: "var(--bg1)" }}>
        <div className="section-inner">
          <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "3rem", alignItems: "start" }}>
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="eyebrow" style={{ marginBottom: "0.6rem" }}>Ready to Build the Future?</p>
              <h2 className="section-title" style={{ marginBottom: "1.25rem", fontSize: "clamp(1.5rem,3vw,2.2rem)" }}>Send us a compelling note that covers:</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2rem" }}>
                {[
                  { label: "Your AI Journey", body: "Who you are and what drives your work in Applied AI" },
                  { label: "Your Vision", body: "Why you want to architect the future with AtomsAI" },
                  { label: "Your Best Work", body: "The most interesting AI system you've built or research you've conducted" },
                  { label: "Your Approach", body: "How you turn complexity into elegant, production-ready solutions" },
                  { label: "Your Impact", body: "A problem you solved that seemed impossible at first" },
                ].map((item) => (
                  <div key={item.label} style={{ display: "flex", gap: "0.6rem" }}>
                    <span style={{ color: "var(--blue2)", flexShrink: 0 }}>•</span>
                    <div>
                      <span style={{ fontWeight: 500, fontSize: 14 }}>{item.label}: </span>
                      <span style={{ fontSize: 14, color: "var(--text2)", fontWeight: 300 }}>{item.body}</span>
                    </div>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: 13, color: "var(--text3)", fontWeight: 300, marginBottom: "1.5rem" }}>
                We read every application. Quality over quantity — show us how you think, not just what you've done.
              </p>
              <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text2)", marginBottom: "1rem" }}>
                Open Roles: Applied AI Engineer • AI Researcher • Systems Architect
              </p>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <a href="mailto:careers@atomsai.com">
                  <MagBtn style={{ padding: "0.85rem 2rem", borderRadius: 10, fontSize: 14, fontWeight: 500, background: "linear-gradient(135deg,rgba(59,130,246,0.95),rgba(99,102,241,0.95))", color: "#fff", border: "none", boxShadow: "0 0 24px rgba(59,130,246,0.25)" }}>
                    Apply Now
                  </MagBtn>
                </a>
                <a href="mailto:careers@atomsai.com">
                  <MagBtn style={{ padding: "0.85rem 2rem", borderRadius: 10, fontSize: 14, background: "transparent", color: "var(--text)", border: "1px solid var(--border-hover)" }}>
                    Ask Questions
                  </MagBtn>
                </a>
              </div>
              <p style={{ fontSize: 12, color: "var(--text3)", marginTop: "1rem" }}>
                Questions? Email us at <a href="mailto:careers@atomsai.com" style={{ color: "var(--blue2)" }}>careers@atomsai.com</a>
              </p>
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(1,1fr)", gap: "1rem" }}>
                {CULTURE.map((c, i) => (
                  <GlowCard key={c.title} style={{ padding: "1.5rem" }}>
                    <c.Icon size={20} color="var(--blue2)" strokeWidth={1.5} style={{ display: "block", marginBottom: "0.6rem" }} />
                    <h3 style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 600, marginBottom: "0.4rem" }}>{c.title}</h3>
                    <p style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.65, fontWeight: 300 }}>{c.body}</p>
                  </GlowCard>
                ))}
              </div>

              <GlowCard style={{ padding: "1.75rem" }}>
                <p className="eyebrow" style={{ marginBottom: "1rem" }}>What We Offer</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
                  {PERKS.map((p) => (
                    <div key={p.label} style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
                      <Check size={12} color="var(--teal)" strokeWidth={2.5} style={{ flexShrink: 0, marginTop: 2 }} />
                      <div>
                        <span style={{ fontWeight: 500, fontSize: 12.5 }}>{p.label}: </span>
                        <span style={{ fontSize: 12, color: "var(--text2)", fontWeight: 300 }}>{p.body}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </GlowCard>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {["Solve impossible problems", "Work with brilliant minds", "Competitive equity & salary", "Comprehensive health benefits"].map((t) => (
                  <span key={t} style={{ padding: "0.35rem 0.85rem", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 20, fontSize: 12.5, color: "var(--text2)" }}>{t}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
