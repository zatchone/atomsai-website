import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GlowCard } from "../components/ui/GlowCard";
import { MagBtn } from "../components/ui/MagBtn";
import { Breadcrumb } from "../components/ui/Primitives";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
};

const USE_CASES = [
  { dept: "Sales", title: "Lead Follow-Up on WhatsApp", body: "Reps get notified on Slack when a lead fills a form. OpenClaw sends a WhatsApp message within 60 seconds, answers product questions from the knowledge base, and books a call on Calendly. No human needed until the meeting.", stat: "3x more demos booked per rep per week.", color: "#3b82f6" },
  { dept: "Support", title: "Ticket Triage Across Channels", body: "Customers message on WhatsApp, Telegram, or email. OpenClaw reads the message, checks order status in your database, and either resolves it or routes to the right person with full context attached.", stat: "First-response time dropped from 4 hours to under 2 minutes.", color: "#14b8a6" },
  { dept: "Logistics", title: "Delivery Status Updates", body: "Drivers update status via Telegram. OpenClaw parses the update, logs it in your tracking system, and sends the customer a WhatsApp notification with ETA. Dispatchers get a Slack summary every hour.", stat: "Customer 'where is my order' calls dropped by 70%.", color: "#a78bfa" },
  { dept: "Dispatch", title: "After-Hours Call Handling", body: "When the office closes, OpenClaw picks up calls via voice, captures the issue, checks technician availability in your scheduling system, and confirms the appointment via SMS. All before morning.", stat: "Zero missed emergency calls. Techs arrive with full job context.", color: "#f59e0b" },
  { dept: "Healthcare", title: "Patient Intake & Reminders", body: "Patients text symptoms on WhatsApp. OpenClaw collects structured intake data, checks insurance eligibility, sends appointment reminders, and flags urgent cases for immediate nurse review.", stat: "No-show rate cut from 22% to 8%. Intake paperwork reduced by half.", color: "#ec4899" },
  { dept: "Finance", title: "Expense Report Collection", body: "Employees photograph receipts and send them via Telegram or WhatsApp. OpenClaw extracts vendor, amount, category, and date, then submits to your accounting system for approval.", stat: "Expense processing time: 3 days to same day.", color: "#34d399" },
  { dept: "HR", title: "Employee Onboarding Assistant", body: "New hires message OpenClaw on Slack with questions about benefits, IT setup, or policies. It pulls answers from your internal docs and escalates anything it can't handle to the right department.", stat: "HR ticket volume from new hires dropped 60% in first month.", color: "#60a5fa" },
  { dept: "DevOps", title: "Infrastructure Alerts & Response", body: "Monitoring tools fire alerts to OpenClaw via webhook. It checks service health, runs diagnostic commands over SSH, attempts auto-recovery, and posts a status update to the team Discord channel.", stat: "Mean time to recovery cut from 45 minutes to 6 minutes.", color: "#f97316" },
  { dept: "Real Estate", title: "Property Inquiry Bot", body: "Buyers message on WhatsApp or Instagram asking about listings. OpenClaw answers from your MLS data, sends photos, schedules viewings, and hands off to the agent with a lead score and conversation history.", stat: "Agents spend time on qualified buyers only. Lead conversion up 40%.", color: "#8b5cf6" },
];

const SERVICES = [
  { title: "Infrastructure Architecture", body: "VPS provisioning, Docker orchestration, WebSocket gateway configuration, persistent storage, SSL/TLS, and high-availability setup for 24/7 uptime.", icon: "⬡" },
  { title: "Custom Skills Development", body: "Build bespoke OpenClaw skills for your workflows: CRM integration, document processing, data pipelines, and domain-specific automation.", icon: "◈" },
  { title: "Multi-Agent Orchestration", body: "Coordinate specialized agents (strategy, dev, marketing, support) as a team via STATE.yaml patterns and parallel execution without orchestrator overhead.", icon: "◎" },
  { title: "Security & Access Control", body: "API key management, credential isolation, audit trails, skill source code review, and enterprise security hardening for OpenClaw deployments.", icon: "⬢" },
  { title: "Channel Integration & Configuration", body: "WhatsApp Business API, Telegram Bot API, Slack App, Discord Bot, Microsoft Teams: each channel configured with proper auth and message routing.", icon: "◇" },
  { title: "Knowledge Base & RAG Setup", body: "Vector-powered semantic search, markdown memory files, persistent knowledge bases, and context management for accurate, contextual AI responses.", icon: "⟁" },
];

const PRODUCTION_SERVICES = [
  { title: "OpenClaw Infrastructure Setup", body: "Production-grade Docker deployment with VPS provisioning, WebSocket gateway, SSL, persistent storage, automated backups, and monitoring. Your OpenClaw instance running 24/7 with 99.9% uptime." },
  { title: "Multi-Channel Deployment", body: "Configure and connect OpenClaw to WhatsApp, Telegram, Slack, Discord, Signal, iMessage, Microsoft Teams, and Google Chat. Unified AI assistant across every platform your team uses." },
  { title: "Custom Skills & Automation", body: "Build custom OpenClaw skills for your specific workflows: CRM sync, content pipelines, market research, project management, and domain-specific automation with proper security." },
  { title: "Security & Compliance Hardening", body: "Enterprise security for OpenClaw: credential isolation, API key rotation, skill auditing, network segmentation, encrypted storage, and compliance with SOC 2, HIPAA, GDPR requirements." },
  { title: "Knowledge Base & Memory Systems", body: "Implement RAG-powered knowledge bases, semantic memory search, vector databases, and persistent context management for OpenClaw agents that truly understand your business." },
  { title: "OpenClaw Managed Services", body: "Ongoing monitoring, skill updates, security patches, performance optimization, channel maintenance, and incident response for production OpenClaw deployments." },
];

export function OpenClawPage() {
  return (
    <div className="page-enter" style={{ paddingTop: 0 }}>

      {/* Hero */}
      <section style={{ padding: "5rem clamp(1.25rem,4vw,2rem) 4rem", position: "relative", overflow: "hidden" }}>
        <div aria-hidden style={{ position: "absolute", top: "10%", left: "50%", transform: "translateX(-50%)", width: "min(600px,90vw)", height: 340, background: "radial-gradient(ellipse,rgba(99,102,241,0.16),transparent 70%)", filter: "blur(50px)", pointerEvents: "none" }} />
        <div className="section-inner" style={{ position: "relative" }}>
          <Breadcrumb crumbs={[{ label: "Home", to: "/" }, { label: "OpenClaw" }]} />
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: "1rem" }}>OpenClaw Implementation</motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.07 }}
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.2rem,5.5vw,3.75rem)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05, marginBottom: "1.25rem", maxWidth: 820, margin: "0 auto 1.25rem" }}
          >
            Your AI Assistant, Everywhere You Message
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.13 }}
            style={{ fontSize: "clamp(1rem,2vw,1.1rem)", color: "var(--text2)", maxWidth: 620, lineHeight: 1.75, fontWeight: 300, margin: "0 auto 2rem" }}
          >
            Deploy OpenClaw as your self-hosted AI control plane across WhatsApp, Telegram, Slack, Discord, and 10+ messaging channels. Full data sovereignty, enterprise security, and custom skills, set up by experts.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "2rem" }}
          >
            <Link to="/discuss">
              <MagBtn style={{ padding: "0.85rem 2rem", borderRadius: 10, fontSize: 14, fontWeight: 500, background: "var(--text)", color: "var(--bg)", border: "none" }}>
                Get Setup Assessment
              </MagBtn>
            </Link>
            <Link to="/implementation">
              <MagBtn style={{ padding: "0.85rem 2rem", borderRadius: 10, fontSize: 14, background: "transparent", color: "var(--text)", border: "1px solid var(--border-hover)" }}>
                View Implementation Process
              </MagBtn>
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap", justifyContent: "center" }}
          >
            {["10+ Channels", "Self-Hosted", "Data Sovereignty"].map((tag) => (
              <span key={tag} style={{ padding: "0.3rem 0.85rem", background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 20, fontSize: 12.5, color: "var(--blue2)", fontWeight: 500 }}>{tag}</span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Quick Use Cases */}
      <section className="section" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="section-inner">
          <motion.header variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ marginBottom: "2.5rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Real OpenClaw Deployments</p>
            <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>How teams across industries use OpenClaw</h2>
          </motion.header>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1rem" }}>
            {USE_CASES.slice(0, 6).map((uc, i) => (
              <motion.div key={uc.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <GlowCard style={{ padding: "1.5rem", height: "100%", borderLeft: `2px solid ${uc.color}` }}>
                  <span style={{ fontSize: 10, fontWeight: 600, color: uc.color, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "0.5rem" }}>{uc.dept}</span>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 700, marginBottom: "0.5rem" }}>{uc.title}</h3>
                  <p style={{ fontSize: 12.5, color: uc.color, fontWeight: 600 }}>{uc.stat}</p>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Production Services */}
      <section className="section" style={{ borderTop: "1px solid var(--border)", background: "var(--bg1)" }}>
        <div className="section-inner">
          <motion.header variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ marginBottom: "2.5rem" }}>
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>OpenClaw Production Services</p>
            <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>End-to-end deployment</h2>
            <p className="section-sub">From infrastructure setup to ongoing monitoring and optimization.</p>
          </motion.header>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {PRODUCTION_SERVICES.map((s, i) => (
              <motion.div key={s.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <GlowCard style={{ padding: "1.5rem" }}>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 600, marginBottom: "0.5rem" }}>{s.title}</h3>
                  <p style={{ fontSize: 13.5, color: "var(--text2)", lineHeight: 1.6, fontWeight: 300 }}>{s.body}</p>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ borderTop: "1px solid var(--border)", textAlign: "center", background: "linear-gradient(to bottom, var(--bg), var(--bg1))" }}>
        <div className="section-inner reveal">
          <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>Ready to Deploy Your AI Assistant Everywhere?</h2>
          <p className="section-sub" style={{ margin: "0 auto 2rem", textAlign: "center" }}>
            OpenClaw gives you the power of a unified AI assistant across every messaging channel, self-hosted, secure, and fully under your control. Let us handle the setup.
          </p>
          <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", justifyContent: "center" }}>
            <Link to="/discuss">
              <MagBtn style={{ padding: "0.85rem 2.25rem", borderRadius: 10, fontSize: 14, fontWeight: 500, background: "linear-gradient(135deg,rgba(59,130,246,0.95),rgba(99,102,241,0.95))", color: "#fff", border: "none", boxShadow: "0 0 28px rgba(59,130,246,0.3)" }}>
                Schedule Assessment
              </MagBtn>
            </Link>
            <Link to="/implementation">
              <MagBtn style={{ padding: "0.85rem 2.25rem", borderRadius: 10, fontSize: 14, background: "transparent", color: "var(--text)", border: "1px solid var(--border-hover)" }}>
                View Our Process
              </MagBtn>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
