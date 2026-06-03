import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { GlowCard } from "../components/ui/GlowCard";
import { MagBtn } from "../components/ui/MagBtn";
import { Breadcrumb, Tip } from "../components/ui/Primitives";
import {
  TrendingUp, Headphones, DollarSign, Settings, Users,
  Database, Network, GitMerge, UserCheck, BarChart2,
  Shield, Monitor, ArrowRight,
} from "lucide-react";

const DEPT_ICONS = {
  Sales:      TrendingUp,
  Support:    Headphones,
  Finance:    DollarSign,
  Operations: Settings,
  People:     Users,
};

const DEPARTMENTS = [
  {
    name: "Sales", Icon: TrendingUp,
    color: "#3b82f6",
    items: [
      "AI Lead Scoring & Routing", "SDR Email Sequencing Assistant",
      "Opportunity Enrichment & Hygiene", "Cross-Sell Recommendation Engine",
      "Renewal Risk Alerts", "AppKit Sales Intelligence Agent",
      "OpenClaw Sales Lead Follow-Up (WhatsApp)",
    ],
  },
  {
    name: "Support", Icon: Headphones,
    color: "#14b8a6",
    items: [
      "Support Triage & Intent Detection", "Agent Assist Reply Drafts",
      "Knowledge Base RAG Search", "Auto-Tag & Deduplicate Tickets",
      "AppKit Customer Support Agent", "OpenClaw Support Ticket Triage",
    ],
  },
  {
    name: "Finance", Icon: DollarSign,
    color: "#a78bfa",
    items: [
      "Quote-to-Cash Checks", "Collections Nudges",
      "Expense Receipt Matching", "Revenue Recognition Checks",
      "OpenClaw Expense Report Collection",
    ],
  },
  {
    name: "Operations", Icon: Settings,
    color: "#f59e0b",
    items: [
      "Intake → Ticketing Orchestration", "Vendor Onboarding",
      "Shift Scheduling Assistant", "Inventory Forecasting",
      "OpenAI AppKit Production Implementation",
      "AppKit Multi-Agent Workflow Design",
      "OpenClaw Multi-Channel AI Setup",
    ],
  },
  {
    name: "People", Icon: Users,
    color: "#ec4899",
    items: [
      "Interview Scheduling", "Policy Q&A Assistant",
      "Onboarding Checklist Automation",
    ],
  },
];

const PLATFORM_CAPS = [
  { Icon: Database,   title: "Data connectors & ETL-lite",   body: "Native connectors, schema mapping, and secure sync from CRM, ERP, helpdesk, and data warehouses." },
  { Icon: Network,    title: "Knowledge graph & RAG",         body: "Graph-aware retrieval with citations across docs, tickets, calls, and policies for trustworthy answers." },
  { Icon: GitMerge,   title: "Workflow orchestration",        body: "Deterministic agents with state, retries, SLAs, and incident routing — built for production." },
  { Icon: UserCheck,  title: "Human-in-the-loop",             body: "Reviews, approvals, and escalation paths that keep people in control of critical decisions." },
  { Icon: Shield,     title: "Guardrails & compliance",       body: "Policy enforcement, audit logs, and PII controls designed for regulated environments." },
  { Icon: BarChart2,  title: "Monitoring & ROI",              body: "Dashboards for quality, latency, and cost with outcome tracking to prove business value." },
];

const INTEGRATIONS = [
  { cat: "CRM", tools: ["Salesforce", "HubSpot", "Zoho CRM", "Dynamics 365", "SAP", "NetSuite", "Attio"] },
  { cat: "Support", tools: ["Zendesk", "Intercom", "ServiceNow", "Jira", "Freshdesk"] },
  { cat: "Finance", tools: ["Stripe", "Chargebee", "PayPal", "QuickBooks", "Xero"] },
  { cat: "Comms", tools: ["Gmail", "Outlook", "Slack", "Microsoft Teams", "Twilio", "Aircall", "JustCall", "Front", "Helpwise"] },
  { cat: "Docs & Storage", tools: ["Google Drive", "OneDrive", "Box", "Confluence", "Notion"] },
  { cat: "Commerce", tools: ["Shopify", "WooCommerce", "Magento"] },
  { cat: "Data", tools: ["Snowflake", "BigQuery", "Airtable", "Clay"] },
  { cat: "Project", tools: ["Asana", "Trello", "Monday.com"] },
  { cat: "Sales Intelligence", tools: ["Gong", "Outreach", "ServiceAgent", "Resend", "Retell", "Vapi"] },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] } }),
};

export function ProcessCatalogPage() {
  const [active, setActive] = useState(0);

  return (
    <div className="page-enter" style={{ paddingTop: 0 }}>
      {/* Hero */}
      <section
        style={{
          padding: "4rem clamp(1.25rem, 4vw, 2rem) 3.5rem",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: "10%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "min(600px, 90vw)",
            height: 320,
            background: "radial-gradient(ellipse,rgba(59,130,246,0.14),transparent 70%)",
            filter: "blur(40px)",
            pointerEvents: "none",
          }}
        />
        <div className="section-inner" style={{ position: "relative" }}>
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ marginBottom: "1rem" }}
          >
            Process Catalog
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 }}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
              marginBottom: "1.25rem",
            }}
          >
            Operational AI, ready to run
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            style={{
              fontSize: "clamp(1rem, 2vw, 1.15rem)",
              color: "var(--text2)",
              maxWidth: 600,
              lineHeight: 1.75,
              fontWeight: 300,
              margin: "0 auto 2rem",
            }}
          >
            Process accelerators that plug into CRM, Support, Finance and more — governed, measurable ROI, production-ready.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", justifyContent: "center" }}
          >
            <Link to="/discuss">
              <MagBtn style={{ padding: "0.85rem 2rem", borderRadius: 10, fontSize: 14, fontWeight: 500, background: "var(--text)", color: "var(--bg)", border: "none" }}>
                Speak with our team
              </MagBtn>
            </Link>
            <a href="#accelerators">
              <MagBtn style={{ padding: "0.85rem 2rem", borderRadius: 10, fontSize: 14, background: "transparent", color: "var(--text)", border: "1px solid var(--border-hover)" }}>
                Explore Accelerators
              </MagBtn>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Process Accelerators */}
      <section id="accelerators" className="section" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="section-inner">
          <motion.header
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ marginBottom: "2.5rem" }}
          >
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Process Accelerators</p>
            <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>
              A curated set of deployable blueprints
            </h2>
            <p className="section-sub">
              Grouped by department. No long projects — plug in, configure, measure.
            </p>
          </motion.header>

          {/* Department tabs */}
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "2rem" }}>
            {DEPARTMENTS.map((d, i) => {
              const DIcon = d.Icon;
              return (
                <button
                  key={d.name} type="button" onClick={() => setActive(i)}
                  style={{
                    padding: "0.5rem 1.1rem", borderRadius: 20, fontSize: 13.5,
                    fontWeight: active === i ? 600 : 400,
                    background: active === i ? d.color : "var(--surface)",
                    color: active === i ? "#fff" : "var(--text2)",
                    border: `1px solid ${active === i ? d.color : "var(--border)"}`,
                    cursor: "pointer", transition: "all 150ms ease",
                    display: "flex", alignItems: "center", gap: "0.4rem",
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
                  }}
                >
                  <DIcon size={12} strokeWidth={2} />
                  {d.name}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <GlowCard style={{ padding: "2rem 2.25rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
                  {(() => { const DIcon = DEPARTMENTS[active].Icon; return <DIcon size={20} color={DEPARTMENTS[active].color} strokeWidth={1.5} />; })()}
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700 }}>
                    {DEPARTMENTS[active].name}
                  </h3>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                    gap: "0.65rem",
                  }}
                >
                  {DEPARTMENTS[active].items.map((item, i) => (
                    <motion.div
                      key={item}
                      custom={i}
                      variants={fadeUp}
                      initial="hidden"
                      animate="visible"
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.6rem",
                        padding: "0.85rem 1rem",
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid var(--border)",
                        borderRadius: 10,
                        fontSize: 14,
                        color: "var(--text2)",
                        lineHeight: 1.5,
                      }}
                    >
                      <span style={{ color: DEPARTMENTS[active].color, marginTop: 2, flexShrink: 0 }}>→</span>
                      {item}
                    </motion.div>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          </AnimatePresence>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{
              marginTop: "2rem",
              padding: "1.5rem 2rem",
              background: "rgba(59,130,246,0.06)",
              border: "1px solid rgba(59,130,246,0.2)",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <p style={{ fontSize: 14, color: "var(--text2)", fontWeight: 300 }}>
              Don't see your workflow? We audit and automate custom processes across any stack.
            </p>
            <Link to="/discuss">
              <MagBtn style={{ padding: "0.65rem 1.5rem", borderRadius: 8, fontSize: 13.5, background: "var(--blue)", color: "#fff", border: "none" }}>
                Request a Process Audit
              </MagBtn>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Platform Capabilities */}
      <section className="section" style={{ borderTop: "1px solid var(--border)", background: "var(--bg1)" }}>
        <div className="section-inner">
          <motion.header
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "3rem" }}
          >
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Platform Capabilities</p>
            <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>
              One platform to architect, deploy, and monitor AI
            </h2>
            <p className="section-sub" style={{ margin: "0 auto", textAlign: "center" }}>
              Combining research-grade intelligence with implementation depth.{" "}
              <Link to="/research" style={{ color: "var(--blue2)" }}>Learn more in our Research.</Link>
            </p>
          </motion.header>

          <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
            {PLATFORM_CAPS.map((cap, i) => (
              <motion.div key={cap.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <GlowCard style={{ padding: "2rem", height: "100%" }}>
                  <cap.Icon size={22} color="var(--blue2)" strokeWidth={1.5} style={{ display: "block", marginBottom: "1rem" }} />
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, marginBottom: "0.6rem" }}>
                    {cap.title}
                  </h3>
                  <p style={{ fontSize: 13.5, color: "var(--text2)", lineHeight: 1.65, fontWeight: 300 }}>{cap.body}</p>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Capabilities */}
      <section className="section" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="section-inner">
          <motion.header
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ marginBottom: "3rem" }}
          >
            <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>Integration Capabilities</p>
            <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>
              We integrate with your existing stack
            </h2>
            <p className="section-sub">
              CRM, ERP, helpdesk, communication, finance, and data tools.{" "}
              <Link to="/implementation" style={{ color: "var(--blue2)" }}>Learn how we ship integrations in our Implementation.</Link>
            </p>
          </motion.header>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {INTEGRATIONS.map((group, gi) => (
              <motion.div
                key={group.cat}
                custom={gi}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <p style={{ fontSize: 11, fontWeight: 600, color: "var(--text3)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.65rem" }}>
                  {group.cat}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {group.tools.map((t) => (
                    <span
                      key={t}
                      style={{
                        padding: "0.35rem 0.9rem",
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                        borderRadius: 20,
                        fontSize: 13,
                        color: "var(--text2)",
                        transition: "border-color 0.2s",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{
              marginTop: "2.5rem",
              padding: "1.5rem 2rem",
              background: "rgba(59,130,246,0.06)",
              border: "1px solid rgba(59,130,246,0.2)",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <p style={{ fontSize: 14, color: "var(--text2)", fontWeight: 300 }}>
              Don't see your system?
            </p>
            <Link to="/discuss">
              <MagBtn style={{ padding: "0.65rem 1.5rem", borderRadius: 8, fontSize: 13.5, background: "var(--blue)", color: "#fff", border: "none" }}>
                Let's Discuss Your Tech Stack →
              </MagBtn>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
