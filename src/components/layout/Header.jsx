import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS } from "../../data/navigation";
import { useTheme } from "../../context/ThemeContext";
import {
  Activity, Cpu, Zap, Sun, Moon, Menu, X, ChevronDown,
} from "lucide-react";

const SOLUTIONS_ITEMS = [
  { label: "AI for SMBs",         path: "/ai-for-smbs",         desc: "Ship real outcomes in 4–8 weeks" },
  { label: "AI for Enterprises",  path: "/ai-for-enterprises",  desc: "Compliance-first, measurable ROI" },
];

/* ─── TELEMETRY HOOK ─────────────────────────────────────────────────── */
function useTick(base, lo, hi, ms) {
  const [v, setV] = useState(base);
  useEffect(() => {
    const id = setInterval(() => setV(+(lo + Math.random() * (hi - lo)).toFixed(0)), ms);
    return () => clearInterval(id);
  }, [lo, hi, ms]);
  return v;
}

/* ─── METRICS BANNER ─────────────────────────────────────────────────── */
export function MetricsBanner() {
  const latency  = useTick(86, 84, 89, 3000);
  const threads  = useTick(248, 210, 290, 3200);
  const leverage = useTick(84, 78, 92, 3500);

  const METRICS = [
    { label: "Global p99 Latency",      value: `${latency}ms`,                      color: "#34d399", Icon: Activity },
    { label: "Active Agentic Threads",  value: threads.toLocaleString(),             color: "#60a5fa", Icon: Cpu },
    { label: "System Leverage",         value: `${(leverage / 10).toFixed(1)}x`,    color: "#a78bfa", Icon: Zap },
  ];

  return (
    <div style={{
      height: 36,
      background: "rgba(3,7,18,0.90)",
      backdropFilter: "blur(20px) saturate(180%)",
      borderBottom: "1px solid rgba(255,255,255,0.05)",
      display: "flex", alignItems: "center",
      padding: "0 clamp(1rem,3vw,2rem)",
      overflow: "hidden",
      position: "relative",
      zIndex: 490,
    }}>
      {/* Status dot */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", flexShrink: 0, paddingRight: "1.25rem", borderRight: "1px solid rgba(255,255,255,0.05)", marginRight: "1.25rem" }}>
        <span style={{
          width: 6, height: 6, borderRadius: "50%",
          background: "#34d399",
          boxShadow: "0 0 0 0 rgba(52,211,153,0.4)",
          animation: "pulse-dot 2s infinite",
          display: "inline-block",
        }} />
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 600, color: "#34d399", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Nodes: Operational
        </span>
      </div>

      {/* Metrics */}
      <div style={{ display: "flex", gap: "2rem", flex: 1 }}>
        {METRICS.map((m) => (
          <div key={m.label} style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
            <m.Icon size={10} color={m.color} strokeWidth={2.5} />
            <span style={{ fontSize: 10, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.07em" }}>{m.label}</span>
            <motion.span
              key={m.value}
              initial={{ opacity: 0.4, y: -3 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 700, color: m.color }}
            >
              {m.value}
            </motion.span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── SOLUTIONS DROPDOWN ─────────────────────────────────────────────── */
function SolutionsDropdown({ close }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.97 }}
      transition={{ duration: 0.12 }}
      style={{
        position: "absolute",
        top: "calc(100% + 10px)", left: "50%",
        transform: "translateX(-50%)",
        background: "rgba(4,9,26,0.97)",
        backdropFilter: "blur(28px) saturate(180%)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 12, padding: "0.5rem",
        minWidth: 230,
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05), 0 20px 50px rgba(0,0,0,0.7)",
        zIndex: 600,
      }}
    >
      {SOLUTIONS_ITEMS.map(({ label, path, desc }) => (
        <Link
          key={path} to={path} onClick={close}
          style={{ display: "block", padding: "0.7rem 0.9rem", borderRadius: 8, transition: "background 150ms" }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(59,130,246,0.08)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <p style={{ fontSize: 13.5, fontWeight: 500, color: "var(--text)", marginBottom: "0.15rem" }}>{label}</p>
          <p style={{ fontSize: 11.5, color: "var(--text3)", fontWeight: 300 }}>{desc}</p>
        </Link>
      ))}
    </motion.div>
  );
}

/* ─── HEADER ─────────────────────────────────────────────────────────── */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const { pathname } = useLocation();
  const { dark, toggle } = useTheme();
  const solutionsRef = useRef(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setMenuOpen(false); setSolutionsOpen(false); }, [pathname]);

  useEffect(() => {
    const fn = (e) => {
      if (solutionsRef.current && !solutionsRef.current.contains(e.target)) setSolutionsOpen(false);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const headerBg = scrolled
    ? dark ? "rgba(3,7,18,0.88)" : "rgba(240,244,255,0.90)"
    : "transparent";

  return (
    <>
      <MetricsBanner />
      <header style={{
        position: "fixed", top: 36, left: 0, right: 0, zIndex: 500,
        background: headerBg,
        backdropFilter: scrolled ? "blur(28px) saturate(180%)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(28px) saturate(180%)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "1px solid transparent",
        boxShadow: scrolled ? "inset 0 1px 0 rgba(255,255,255,0.04), 0 1px 40px rgba(0,0,0,0.45)" : "none",
        transition: "background 180ms ease, backdrop-filter 180ms ease, border-color 180ms ease, box-shadow 180ms ease",
      }}>
        <div style={{
          maxWidth: 1280, margin: "0 auto",
          padding: "0 clamp(1rem,3vw,2rem)",
          height: "var(--header-h)",
          display: "flex", alignItems: "center", gap: "1rem",
        }}>
          {/* Logo */}
          <Link to="/" style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexShrink: 0 }} aria-label="AtomsAI home">
            <LogoMark />
            <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.03em", fontFamily: "var(--font-display)" }}>AtomsAI</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hide-mobile" style={{ display: "flex", flex: 1, justifyContent: "center", gap: 2 }} aria-label="Main">
            {NAV_ITEMS.map(({ label, path }) => {
              const active = pathname === path || (path === "/solutions" && ["/ai-for-smbs", "/ai-for-enterprises"].includes(pathname));
              const isSolutions = label === "Solutions";
              return isSolutions ? (
                <div key={path} ref={solutionsRef} style={{ position: "relative" }}>
                  <button
                    type="button"
                    onClick={() => setSolutionsOpen((o) => !o)}
                    style={{
                      padding: "0.45rem 0.85rem", fontSize: 13.5,
                      fontWeight: active ? 500 : 400,
                      color: active ? "var(--text)" : "var(--text2)",
                      borderRadius: 6, background: "none", border: "none",
                      cursor: "pointer", display: "flex", alignItems: "center", gap: "0.3rem",
                      fontFamily: "var(--font-body)", transition: "color 150ms ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = active ? "var(--text)" : "var(--text2)")}
                  >
                    {label}
                    <ChevronDown size={10} strokeWidth={2} style={{ transform: solutionsOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 150ms ease", opacity: 0.6 }} />
                  </button>
                  <AnimatePresence>
                    {solutionsOpen && <SolutionsDropdown close={() => setSolutionsOpen(false)} />}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={path} to={path}
                  style={{
                    padding: "0.45rem 0.85rem", fontSize: 13.5,
                    fontWeight: active ? 500 : 400,
                    color: active ? "var(--text)" : "var(--text2)",
                    borderRadius: 6, position: "relative",
                    transition: "color 150ms ease", fontFamily: "var(--font-body)",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = active ? "var(--text)" : "var(--text2)")}
                >
                  {label}
                  {active && <span style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 18, height: 1, background: "var(--blue2)", borderRadius: 1 }} />}
                </Link>
              );
            })}
          </nav>

          {/* Theme toggle */}
          <button
            type="button" onClick={toggle} aria-label="Toggle theme" className="hide-mobile"
            style={{ background: "var(--surface)", border: "1px solid var(--border-hover)", borderRadius: 8, padding: "0.42rem 0.6rem", color: "var(--text2)", fontSize: 14, cursor: "pointer", flexShrink: 0, lineHeight: 1, transition: "border-color 150ms, background 150ms" }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border-hover)")}
          >
            {dark ? <Sun size={14} strokeWidth={2} /> : <Moon size={14} strokeWidth={2} />}
          </button>

          {/* CTA */}
          <Link to="/discuss" className="hide-mobile"
            style={{ padding: "0.48rem 1.3rem", background: "linear-gradient(135deg,rgba(59,130,246,0.92),rgba(99,102,241,0.92))", border: "1px solid rgba(99,102,241,0.45)", borderRadius: 8, fontSize: 13.5, fontWeight: 500, color: "#fff", boxShadow: "0 0 20px rgba(59,130,246,0.25)", flexShrink: 0, display: "inline-block", transition: "box-shadow 150ms ease, transform 150ms ease" }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 0 32px rgba(59,130,246,0.45)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 0 20px rgba(59,130,246,0.25)"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            Let's Discuss
          </Link>

          {/* Hamburger */}
          <button
            type="button" className="mobile-menu-btn" onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen} aria-label="Toggle menu"
            style={{ display: "none", marginLeft: "auto", background: "none", border: "1px solid var(--border)", borderRadius: 8, padding: "0.45rem 0.7rem", color: "var(--text)", lineHeight: 1 }}
          >
            {menuOpen ? <X size={18} strokeWidth={2} /> : <Menu size={18} strokeWidth={2} />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
              style={{ display: "flex", flexDirection: "column", gap: 4, padding: "1rem clamp(1rem,3vw,2rem) 1.5rem", borderTop: "1px solid var(--border)", background: dark ? "rgba(3,7,18,0.97)" : "rgba(240,244,255,0.97)", backdropFilter: "blur(24px)" }}
            >
              {NAV_ITEMS.map(({ label, path }) =>
                label === "Solutions" ? (
                  <div key={path}>
                    <p style={{ padding: "0.6rem 0 0.3rem", fontSize: 11, fontWeight: 600, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Solutions</p>
                    {SOLUTIONS_ITEMS.map(({ label: sl, path: sp }) => (
                      <Link key={sp} to={sp} style={{ display: "block", padding: "0.5rem 0.75rem", fontSize: 15, color: pathname === sp ? "var(--text)" : "var(--text2)" }}>→ {sl}</Link>
                    ))}
                  </div>
                ) : (
                  <Link key={path} to={path} style={{ padding: "0.7rem 0", fontSize: 15, color: pathname === path ? "var(--text)" : "var(--text2)", borderBottom: "1px solid var(--border)" }}>
                    {label}
                  </Link>
                )
              )}
              <Link to="/discuss" style={{ marginTop: "0.75rem", padding: "0.85rem", textAlign: "center", background: "var(--blue)", borderRadius: 8, fontWeight: 500, color: "#fff" }}>
                Let's Discuss
              </Link>
              <button type="button" onClick={toggle} style={{ background: "var(--surface)", border: "1px solid var(--border-hover)", borderRadius: 8, padding: "0.7rem", color: "var(--text2)", fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
                {dark ? <><Sun size={14} strokeWidth={2} /> Light Mode</> : <><Moon size={14} strokeWidth={2} /> Dark Mode</>}
              </button>
            </motion.nav>
          )}
        </AnimatePresence>

        <style>{`@media(max-width:900px){.mobile-menu-btn{display:block !important;}}`}</style>
      </header>

      {/* Spacer */}
      <div style={{ height: "calc(var(--header-h) + 36px)" }} />
    </>
  );
}

/* ─── LOGO MARK ──────────────────────────────────────────────────────── */
function LogoMark() {
  return (
    <div style={{ width: 26, height: 26, borderRadius: "50%", border: "1.5px solid rgba(255,255,255,0.65)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", flexShrink: 0 }}>
      <div style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--blue2)" }} />
      <div style={{ position: "absolute", inset: -2, borderRadius: "50%", border: "1px solid rgba(59,130,246,0.3)", animation: "spin 6s linear infinite" }} />
    </div>
  );
}
