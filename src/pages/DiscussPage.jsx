import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlowCard } from "../components/ui/GlowCard";
import { MagBtn } from "../components/ui/MagBtn";
import { Breadcrumb, LoadBtn } from "../components/ui/Primitives";
import { useToast } from "../context/ToastContext";
import {
  TrendingUp, Server, Sliders, Bot, Database, Shield,
  CheckCircle,
} from "lucide-react";

const CHALLENGES = [
  { id: "scale",  label: "Scale Operations",     desc: "Grow AI without growing complexity",     Icon: TrendingUp },
  { id: "infra",  label: "Infrastructure",        desc: "Build the right foundation from day one", Icon: Server },
  { id: "tune",   label: "Model Fine-tuning",      desc: "Adapt foundation models to your domain",  Icon: Sliders },
  { id: "agents", label: "Agentic Automation",     desc: "Deploy autonomous workflows at scale",    Icon: Bot },
  { id: "rag",    label: "Knowledge Retrieval",    desc: "Graph RAG and context engineering",       Icon: Database },
  { id: "secure", label: "Compliance & Security",  desc: "SOC 2, HIPAA, enterprise governance",     Icon: Shield },
];

const INDUSTRIES = [
  "Healthcare","Finance & Banking","Retail & E-commerce","Manufacturing",
  "Legal & Compliance","Real Estate","Education","Telecommunications",
  "Energy & Utilities","Other",
];

const SLOTS = ["Mon 9:00 AM","Mon 2:00 PM","Tue 10:00 AM","Wed 11:00 AM","Thu 3:00 PM","Fri 9:00 AM"];

const SLIDE = {
  enter:  (dir) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
  center: { opacity: 1, x: 0 },
  exit:   (dir) => ({ opacity: 0, x: dir > 0 ? -40 : 40 }),
};

export function DiscussPage() {
  const [step, setStep]           = useState(0);
  const [dir, setDir]             = useState(1);
  const [challenge, setChallenge] = useState(null);
  const [industry, setIndustry]   = useState(null);
  const [slot, setSlot]           = useState(null);
  const [done, setDone]           = useState(false);
  const toast = useToast();

  const go = (next) => { setDir(next > step ? 1 : -1); setStep(next); };

  const submit = async () => {
    if (!slot) { toast("Please select a time slot", "error"); return; }
    await new Promise((r) => setTimeout(r, 1400));
    toast("Session booked — confirmation incoming!", "success", 4000);
    setDone(true);
  };

  if (done) {
    return (
      <div style={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }} style={{ textAlign: "center", maxWidth: 480 }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(20,184,166,0.1)", border: "1px solid rgba(20,184,166,0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 2rem" }}>
            <CheckCircle size={28} color="#14b8a6" strokeWidth={2} />
          </div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: "0.75rem" }}>You're on the calendar.</h2>
          <p style={{ color: "var(--text2)", fontWeight: 300, lineHeight: 1.7 }}>We've reserved your session. Confirmation incoming within 5 minutes. We come fully prepared.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="page-enter" style={{ minHeight: "100vh", padding: "2rem clamp(1.25rem,4vw,2rem) 4rem", maxWidth: 720, margin: "0 auto" }}>
      <Breadcrumb crumbs={[{ label: "Home", to: "/" }, { label: "Let's Discuss" }]} />

      <header style={{ textAlign: "center", marginBottom: "3rem" }}>
        <span className="eyebrow" style={{ display: "block", marginBottom: "0.5rem" }}>Let's Discuss</span>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: "0.75rem" }}>
          Start a Strategic Session
        </h1>
        <p style={{ color: "var(--text2)", fontWeight: 300 }}>Three steps to the right conversation.</p>
      </header>

      <StepIndicator step={step} />

      <div style={{ position: "relative", overflow: "hidden" }}>
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            variants={SLIDE}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {step === 0 && (
              <StepPanel label="Step 1 of 3" title="What's your core challenge?">
                <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "0.75rem", marginBottom: "2rem" }}>
                  {CHALLENGES.map((c) => {
                    const { Icon } = c;
                    return (
                      <GlowCard
                        key={c.id}
                        onClick={() => { setChallenge(c.id); toast(`Selected: ${c.label}`, "info", 1500); }}
                        style={{
                          padding: "1.5rem 1.25rem", cursor: "pointer",
                          borderColor: challenge === c.id ? "rgba(59,130,246,0.5)" : undefined,
                          background: challenge === c.id ? "rgba(59,130,246,0.06)" : undefined,
                        }}
                      >
                        <Icon size={18} color={challenge === c.id ? "var(--blue2)" : "var(--text3)"} strokeWidth={1.5} style={{ marginBottom: "0.75rem" }} />
                        <h4 style={{ fontSize: 13.5, fontWeight: 500, marginBottom: "0.3rem" }}>{c.label}</h4>
                        <p style={{ fontSize: 12, color: "var(--text3)", fontWeight: 300 }}>{c.desc}</p>
                      </GlowCard>
                    );
                  })}\n                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <MagBtn
                    onClick={() => { if (challenge) go(1); else toast("Please select a challenge", "error"); }}
                    style={primaryBtn(!!challenge)}
                  >
                    Continue →
                  </MagBtn>
                </div>
              </StepPanel>
            )}

            {step === 1 && (
              <StepPanel label="Step 2 of 3" title="Select your industry.">
                <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "0.5rem", marginBottom: "2rem" }}>
                  {INDUSTRIES.map((ind) => (
                    <button
                      key={ind} type="button"
                      onClick={() => { setIndustry(ind); toast(`Industry: ${ind}`, "info", 1500); }}
                      style={{
                        background: industry === ind ? "rgba(59,130,246,0.08)" : "var(--surface)",
                        border: `1px solid ${industry === ind ? "rgba(59,130,246,0.4)" : "var(--border)"}`,
                        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
                        borderRadius: 8, padding: "0.7rem 0.75rem",
                        fontSize: 13.5, color: industry === ind ? "var(--blue2)" : "var(--text2)",
                        transition: "all 150ms ease", textAlign: "left", cursor: "pointer",
                      }}
                    >
                      {ind}
                    </button>
                  ))}\n                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <MagBtn onClick={() => go(0)} style={ghostBtn()}>← Back</MagBtn>
                  <MagBtn
                    onClick={() => { if (industry) go(2); else toast("Please select your industry", "error"); }}
                    style={primaryBtn(!!industry)}
                  >
                    Continue →
                  </MagBtn>
                </div>
              </StepPanel>
            )}

            {step === 2 && (
              <StepPanel label="Step 3 of 3" title="Book your strategic session.">
                <GlowCard style={{ padding: "1.75rem", marginBottom: "1.5rem" }}>
                  <p style={{ fontSize: 14, fontWeight: 500, marginBottom: "0.35rem" }}>Choose a time</p>
                  <p style={{ fontSize: 13.5, color: "var(--text2)", marginBottom: "1rem", fontWeight: 300 }}>45-minute strategy call with a senior AtomsAI engineer.</p>
                  <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "0.5rem" }}>
                    {SLOTS.map((s) => (
                      <button
                        key={s} type="button" onClick={() => setSlot(s)}
                        style={{
                          background: slot === s ? "rgba(59,130,246,0.08)" : "var(--bg2)",
                          border: `1px solid ${slot === s ? "rgba(59,130,246,0.4)" : "var(--border)"}`,
                          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
                          borderRadius: 8, padding: "0.6rem",
                          fontSize: 12.5, color: slot === s ? "var(--blue2)" : "var(--text2)",
                          fontFamily: "var(--font-mono)", cursor: "pointer",
                          transition: "all 150ms ease",
                        }}
                      >
                        {s}
                      </button>
                    ))}\n                  </div>
                </GlowCard>
                <FormFields />
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <MagBtn onClick={() => go(1)} style={ghostBtn()}>← Back</MagBtn>
                  <LoadBtn
                    onClick={submit}
                    style={gradientBtn()}
                    loadingText="Booking…"
                  >
                    Book Session →
                  </LoadBtn>
                </div>
              </StepPanel>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function StepIndicator({ step }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginBottom: "3rem" }}>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          animate={{ width: step === i ? 24 : 8 }}
          transition={{ duration: 0.22, ease: [0.16,1,0.3,1] }}
          style={{ height: 7, borderRadius: 4, background: i < step ? "var(--teal)" : step === i ? "var(--blue)" : "var(--border-hover)" }}
        />
      ))}
    </div>
  );
}

function StepPanel({ label, title, children }) {
  return (
    <div>
      <p style={{ fontSize: 11, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.4rem", fontFamily: "var(--font-mono)" }}>{label}</p>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.4rem,3vw,1.75rem)", fontWeight: 600, marginBottom: "1.75rem" }}>{title}</h2>
      {children}
    </div>
  );
}

function FormFields() {
  const inp = {
    width: "100%", background: "var(--surface)", border: "1px solid var(--border)",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
    borderRadius: 8, padding: "0.65rem 0.9rem",
    fontSize: 14, color: "var(--text)", outline: "none",
    fontFamily: "var(--font-body)", transition: "border-color 150ms ease",
  };
  const focus = (e) => (e.target.style.borderColor = "rgba(59,130,246,0.45)");
  const blur  = (e) => (e.target.style.borderColor = "var(--border)");
  const lbl   = { fontSize: 11, color: "var(--text3)", display: "block", marginBottom: "0.35rem", fontWeight: 500, letterSpacing: "0.04em" };

  return (
    <>
      <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginBottom: "0.75rem" }}>
        {[["First Name","Jane"],["Last Name","Smith"]].map(([l,p]) => (
          <div key={l}><label style={lbl}>{l}</label><input placeholder={p} style={inp} onFocus={focus} onBlur={blur} /></div>
        ))}
      </div>
      {[["Work Email","you@company.com"],["Company","Your Company"]].map(([l,p]) => (
        <div key={l} style={{ marginBottom: "0.75rem" }}>
          <label style={lbl}>{l}</label>
          <input placeholder={p} style={inp} onFocus={focus} onBlur={blur} />
        </div>
      ))}
      <div style={{ marginBottom: "1.5rem" }}>
        <label style={lbl}>What's the one thing you most want to solve?</label>
        <textarea placeholder="Describe the problem…" rows={3} style={{ ...inp, resize: "vertical" }} onFocus={focus} onBlur={blur} />
      </div>
    </>
  );
}

const primaryBtn = (active) => ({
  padding: "0.72rem 1.75rem", borderRadius: 9, fontSize: 14, fontWeight: 500,
  background: active ? "var(--text)" : "var(--surface)",
  color: active ? "var(--bg)" : "var(--text3)",
  border: "none", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
  transition: "all 150ms ease",
});
const ghostBtn = () => ({
  padding: "0.72rem 1.4rem", borderRadius: 9, fontSize: 14,
  background: "transparent", color: "var(--text2)",
  border: "1px solid var(--border)", marginRight: "auto",
  transition: "border-color 150ms ease",
});
const gradientBtn = () => ({
  padding: "0.72rem 1.75rem", borderRadius: 9, fontSize: 14, fontWeight: 500,
  background: "linear-gradient(135deg,rgba(59,130,246,0.9),rgba(99,102,241,0.9))",
  color: "#fff", border: "none",
  boxShadow: "0 0 24px rgba(59,130,246,0.28)",
  transition: "box-shadow 150ms ease",
});
