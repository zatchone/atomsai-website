import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GlowCard } from "../components/ui/GlowCard";
import { MagBtn } from "../components/ui/MagBtn";
import { Breadcrumb } from "../components/ui/Primitives";

export function TransformationOfferingPage({ offering, variant }) {
  const isSmb = variant === "smb";
  const crumb = isSmb ? "AI for SMBs" : "AI for Enterprises";

  return (
    <div className="page-enter" style={{ paddingTop: 0 }}>
      <div style={{ padding: "0 clamp(1.25rem,4vw,2rem)", marginTop: "0.5rem" }}>
        <Breadcrumb crumbs={[{ label: "Home", to: "/" }, { label: "Solutions", to: "/solutions" }, { label: crumb }]} />
      </div>
      <OfferingHero offering={offering} />

      {isSmb ? (
        <SpeedRoiSection section={offering.speedSection} />
      ) : (
        <PillarsSection pillars={offering.pillars} />
      )}

      <BulletSection
        title={isSmb ? "What you get" : "Enterprise capabilities"}
        items={isSmb ? offering.whatYouGet : offering.capabilities}
      />

      <BulletSection title="Engagement model" items={offering.engagement} />

      <BottomCta section={offering.bottomCta} />
    </div>
  );
}

function OfferingHero({ offering }) {
  return (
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
          width: "min(560px, 90vw)",
          height: 320,
          background: "radial-gradient(ellipse,rgba(59,130,246,0.12),transparent 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />
      <div className="section-inner reveal" style={{ position: "relative" }}>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            marginBottom: "1.25rem",
            maxWidth: 800,
            margin: "0 auto 1.25rem",
          }}
        >
          {offering.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          style={{
            fontSize: "clamp(1rem, 2vw, 1.15rem)",
            color: "var(--text2)",
            maxWidth: 640,
            lineHeight: 1.75,
            fontWeight: 300,
            margin: "0 auto 2rem",
          }}
        >
          {offering.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14 }}
          style={{
            display: "flex",
            gap: "0.85rem",
            flexWrap: "wrap",
            justifyContent: "center",
            marginBottom: "2rem",
          }}
        >
          <Link to={offering.primaryCta.to}>
            <MagBtn
              style={{
                padding: "0.85rem 2rem",
                borderRadius: 10,
                fontSize: 14,
                fontWeight: 500,
                background: "var(--text)",
                color: "var(--bg)",
                border: "none",
              }}
            >
              {offering.primaryCta.label}
            </MagBtn>
          </Link>
          <Link to={offering.secondaryCta.to}>
            <MagBtn
              style={{
                padding: "0.85rem 2rem",
                borderRadius: 10,
                fontSize: 14,
                background: "transparent",
                color: "var(--text)",
                border: "1px solid var(--border-hover)",
              }}
            >
              {offering.secondaryCta.label}
            </MagBtn>
          </Link>
        </motion.div>

        <SecurityBadges label={offering.securityLabel} badges={offering.badges} />
      </div>
    </section>
  );
}

function SecurityBadges({ label, badges }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.75rem",
        flexWrap: "wrap",
        fontSize: 12.5,
        color: "var(--text3)",
      }}
    >
      <span>{label}</span>
      {badges.map((b, i) => (
        <span key={b} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          {i > 0 && <span style={{ color: "var(--text3)" }}>•</span>}
          <span
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid var(--border)",
              borderRadius: 20,
              padding: "0.2rem 0.75rem",
              color: "var(--text2)",
              fontSize: 12,
            }}
          >
            {b}
          </span>
        </span>
      ))}
    </div>
  );
}

function SpeedRoiSection({ section }) {
  return (
    <section className="section" style={{ borderTop: "1px solid var(--border)", background: "var(--bg1)" }}>
      <div className="section-inner">
        <header className="reveal" style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>
            {section.eyebrow}
          </h2>
          <p className="section-sub" style={{ margin: "0 auto", textAlign: "center" }}>
            {section.subtitle}
          </p>
        </header>
        <div
          className="grid-3"
          style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}
        >
          {section.cards.map((card, i) => (
            <GlowCard key={card.title} className={`reveal reveal-delay-${i + 1}`} style={{ padding: "2rem" }}>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 17,
                  fontWeight: 600,
                  marginBottom: "0.65rem",
                  letterSpacing: "-0.02em",
                }}
              >
                {card.title}
              </h3>
              <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.65, fontWeight: 300 }}>{card.body}</p>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function PillarsSection({ pillars }) {
  return (
    <section className="section" style={{ borderTop: "1px solid var(--border)", background: "var(--bg1)" }}>
      <div className="section-inner">
        <div
          className="grid-3"
          style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}
        >
          {pillars.map((p, i) => (
            <GlowCard key={p.title} className={`reveal reveal-delay-${i + 1}`} style={{ padding: "2rem" }}>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 17,
                  fontWeight: 600,
                  marginBottom: "0.65rem",
                  letterSpacing: "-0.02em",
                }}
              >
                {p.title}
              </h3>
              <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.65, fontWeight: 300 }}>{p.body}</p>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function BulletSection({ title, items }) {
  return (
    <section className="section">
      <div className="section-inner">
        <h2 className="reveal section-title" style={{ marginBottom: "1.5rem", fontSize: "clamp(1.5rem, 3vw, 2rem)" }}>
          {title}
        </h2>
        <GlowCard className="reveal reveal-delay-1" style={{ padding: "2rem 2.25rem" }}>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            {items.map((item) => (
              <li
                key={item}
                style={{
                  fontSize: 15,
                  color: "var(--text2)",
                  display: "flex",
                  gap: "0.75rem",
                  lineHeight: 1.6,
                  fontWeight: 300,
                }}
              >
                <span style={{ color: "var(--teal)", flexShrink: 0 }}>•</span>
                {item}
              </li>
            ))}
          </ul>
        </GlowCard>
      </div>
    </section>
  );
}

function BottomCta({ section }) {
  return (
    <section
      className="section"
      style={{
        borderTop: "1px solid var(--border)",
        textAlign: "center",
        background: "linear-gradient(to bottom, var(--bg), var(--bg1))",
      }}
    >
      <div className="section-inner reveal">
        <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>
          {section.eyebrow}
        </h2>
        <p className="section-sub" style={{ margin: "0 auto 2rem", textAlign: "center" }}>
          {section.subtitle}
        </p>
        <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", justifyContent: "center" }}>
          <Link to={section.primary.to}>
            <MagBtn
              style={{
                padding: "0.85rem 2.25rem",
                borderRadius: 10,
                fontSize: 14,
                fontWeight: 500,
                background: "linear-gradient(135deg,rgba(59,130,246,0.95),rgba(99,102,241,0.95))",
                color: "#fff",
                border: "none",
                boxShadow: "0 0 28px rgba(59,130,246,0.3)",
              }}
            >
              {section.primary.label}
            </MagBtn>
          </Link>
          <Link to={section.secondary.to}>
            <MagBtn
              style={{
                padding: "0.85rem 2.25rem",
                borderRadius: 10,
                fontSize: 14,
                background: "transparent",
                color: "var(--text)",
                border: "1px solid var(--border-hover)",
              }}
            >
              {section.secondary.label}
            </MagBtn>
          </Link>
        </div>
      </div>
    </section>
  );
}
