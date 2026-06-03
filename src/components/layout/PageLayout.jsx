import { motion } from "framer-motion";

export function PageLayout({ eyebrow, title, subtitle, children }) {
  return (
    <div className="page-enter" style={{ minHeight: "100vh", paddingTop: "calc(var(--header-h) + 36px + 2rem)" }}>
      <div className="section-inner" style={{ padding: "0 clamp(1rem, 3vw, 2rem) 6rem" }}>
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ paddingBottom: "3.5rem", borderBottom: "1px solid var(--border)" }}
        >
          {eyebrow && <p className="eyebrow" style={{ marginBottom: "0.6rem" }}>{eyebrow}</p>}
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.2rem, 5vw, 3.75rem)",
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
              marginBottom: subtitle ? "1rem" : 0,
            }}
          >
            {title}
          </h1>
          {subtitle && (
            <p style={{ color: "var(--text2)", fontSize: 16, fontWeight: 300, maxWidth: 560, lineHeight: 1.7 }}>
              {subtitle}
            </p>
          )}
        </motion.header>
        <div style={{ paddingTop: "3.5rem" }}>{children}</div>
      </div>
    </div>
  );
}
