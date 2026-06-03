import { motion } from "framer-motion";

const SECTIONS = [
  {
    title: "Company Information",
    body: "SaaS Labs US, Inc\n355 Bryant Street, #403 San Francisco California 94107\nContact: team@atomsai.com",
  },
  {
    title: "Acceptance of Terms",
    body: "By accessing or using the Services, you agree to be bound by these Terms and our Privacy Policy. If you do not agree, do not use the Services.",
  },
  {
    title: "Use of Services",
    body: "You agree to use the Services in compliance with applicable laws and these Terms. You may not attempt to interfere with or disrupt the Services or access them using a method other than the interface and instructions we provide.",
  },
  {
    title: "Accounts and Security",
    body: "You are responsible for safeguarding your account credentials and for any activities or actions under your account.",
  },
  {
    title: "Intellectual Property",
    body: "We and our licensors retain all right, title, and interest in and to the Services. These Terms do not grant you any rights to use our trademarks, logos, or other brand features.",
  },
  {
    title: "Prohibited Uses",
    list: [
      "Reverse engineering or attempting to derive source code from the Services.",
      "Using the Services to violate any law or infringe any rights of others.",
      "Introducing malware or harmful content.",
    ],
  },
  {
    title: "Disclaimers",
    body: 'The Services are provided "as is" without warranties of any kind, express or implied, including implied warranties of merchantability, fitness for a particular purpose, and non-infringement.',
  },
  {
    title: "Limitation of Liability",
    body: "To the maximum extent permitted by law, the Company shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues.",
  },
  {
    title: "Changes to Terms",
    body: 'We may modify these Terms from time to time. We will update the "Last updated" date above and may provide additional notice as appropriate.',
  },
  {
    title: "Contact",
    body: "For questions about these Terms, contact us at team@atomsai.com.",
  },
];

export function TermsPage() {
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
            Terms of Service
          </h1>
          <p style={{ fontSize: 13.5, color: "var(--text3)" }}>Last updated: August 8, 2025</p>
          <p style={{ fontSize: 14, color: "var(--text2)", marginTop: "1rem", fontWeight: 300, lineHeight: 1.7 }}>
            These Terms of Service ("Terms") govern your access to and use of AtomsAI products, websites, and services (collectively, the "Services"). The Services are provided by SaaS Labs US, Inc ("Company", "we", "us").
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
