import { motion } from "framer-motion";

const SECTIONS = [
  {
    title: "Company Information",
    body: "SaaS Labs US, Inc\n355 Bryant Street, #403 San Francisco California 94107\nContact: team@atomsai.com",
  },
  {
    title: "Information We Collect",
    list: [
      "Contact and account information you provide (e.g., name, email, company).",
      "Usage data, device information, and cookies for analytics and performance.",
      "Content you submit through forms or communications.",
    ],
  },
  {
    title: "How We Use Information",
    list: [
      "To provide, maintain, and improve the Services.",
      "To communicate with you about updates, support, and marketing (where permitted).",
      "To protect against fraud, abuse, and security risks.",
    ],
  },
  {
    title: "Sharing of Information",
    body: "We do not sell your personal information. We may share information with service providers who process data on our behalf, as required by law, or in connection with a business transaction.",
  },
  {
    title: "Data Retention",
    body: "We retain information for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required or permitted by law.",
  },
  {
    title: "Security",
    body: "We implement reasonable technical and organizational measures to protect your information. However, no system is completely secure.",
  },
  {
    title: "Your Choices & Rights",
    body: "Depending on your location, you may have rights to access, correct, or delete personal data, or to object to or restrict certain processing. Contact us at team@atomsai.com to exercise these rights.",
  },
  {
    title: "International Users",
    body: "If you access the Services from outside the United States, you consent to the processing and transfer of your information in the U.S. and other countries where we or our service providers operate.",
  },
  {
    title: "Changes to This Policy",
    body: 'We may update this Privacy Policy from time to time. We will update the "Last updated" date above and may provide additional notice as appropriate.',
  },
  {
    title: "Contact",
    body: "If you have questions or concerns about this Privacy Policy, contact us at team@atomsai.com.",
  },
];

export function PrivacyPage() {
  return (
    <div className="page-enter" style={{ paddingTop: 0, minHeight: "100vh" }}>
      <div className="section-inner" style={{ padding: "4rem clamp(1rem,3vw,2rem) 6rem", maxWidth: 780 }}>
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ paddingBottom: "3rem", borderBottom: "1px solid var(--border)", marginBottom: "3rem" }}
        >
          <p className="eyebrow" style={{ marginBottom: "0.6rem" }}>Legal</p>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 700, letterSpacing: "-0.04em", marginBottom: "0.75rem" }}>
            Privacy Policy
          </h1>
          <p style={{ fontSize: 13.5, color: "var(--text3)" }}>Last updated: August 8, 2025</p>
          <p style={{ fontSize: 14, color: "var(--text2)", marginTop: "1rem", fontWeight: 300, lineHeight: 1.7 }}>
            This Privacy Policy explains how SaaS Labs US, Inc ("Company", "we", "us") collects, uses, and protects information related to your use of AtomsAI products, websites, and services (the "Services").
          </p>
        </motion.header>

        <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
          {SECTIONS.map((sec, i) => (
            <motion.div
              key={sec.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 + i * 0.04, duration: 0.5 }}
            >
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 600, marginBottom: "0.65rem", color: "var(--text)" }}>
                {sec.title}
              </h2>
              {sec.body && (
                <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.8, fontWeight: 300, whiteSpace: "pre-line" }}>{sec.body}</p>
              )}
              {sec.list && (
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                  {sec.list.map((item) => (
                    <li key={item} style={{ display: "flex", gap: "0.6rem", fontSize: 14, color: "var(--text2)", fontWeight: 300 }}>
                      <span style={{ color: "var(--blue2)", flexShrink: 0 }}>•</span>{item}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
