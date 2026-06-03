import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, ChevronDown, Loader2 } from "lucide-react";
import { useToast } from "../../context/ToastContext";

/* ─── TOOLTIP ──────────────────────────────────────────────────────────
   Glassmorphic hover tooltip for technical acronyms and compliance terms.
   Usage: <Tip label="SOC 2 Type II certification for data security">SOC2</Tip>
────────────────────────────────────────────────────────────────────────── */
export function Tip({ children, label }) {
  return (
    <span className="tipwrap">
      <span style={{ borderBottom: "1px dashed rgba(96,165,250,0.38)", cursor: "help", color: "inherit" }}>
        {children}
      </span>
      <span className="tip">{label}</span>
    </span>
  );
}

/* ─── BREADCRUMB ────────────────────────────────────────────────────────
   Linear contextual breadcrumbs for sub-pages
────────────────────────────────────────────────────────────────────────── */
export function Breadcrumb({ crumbs }) {
  return (
    <nav className="breadcrumb" aria-label="breadcrumb">
      {crumbs.map((c, i) => (
        <span key={i} style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
          {i > 0 && <span className="breadcrumb-sep">/</span>}
          {c.to
            ? <Link to={c.to}>{c.label}</Link>
            : <span style={{ color: "var(--text2)" }}>{c.label}</span>
          }
        </span>
      ))}
    </nav>
  );
}

/* ─── SPINNER ───────────────────────────────────────────────────────────
   Polished SVG spinner for async loading states
────────────────────────────────────────────────────────────────────────── */
export function Spinner({ size = 16, color = "currentColor" }) {
  return (
    <Loader2
      size={size}
      color={color}
      strokeWidth={2.5}
      style={{ animation: "spin 0.7s linear infinite", flexShrink: 0 }}
    />
  );
}

/* ─── LOADING BUTTON ────────────────────────────────────────────────────
   Morphs into spinner state on click, disables re-clicks
────────────────────────────────────────────────────────────────────────── */
export function LoadBtn({ children, onClick, style = {}, disabled, loadingText = "Processing…" }) {
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  const handle = async () => {
    if (loading || disabled) return;
    setLoading(true);
    try {
      await (onClick?.() ?? new Promise((r) => setTimeout(r, 1400)));
      toast("Action completed", "success");
    } catch (e) {
      toast("Error completing action", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handle}
      disabled={loading || disabled}
      whileHover={!loading && !disabled ? { scale: 1.02 } : {}}
      whileTap={!loading && !disabled ? { scale: 0.98 } : {}}
      style={{
        display: "inline-flex", alignItems: "center", gap: "0.5rem",
        opacity: disabled && !loading ? 0.45 : 1,
        cursor: loading ? "wait" : disabled ? "not-allowed" : "pointer",
        transition: "opacity 150ms ease, background 150ms ease, transform 150ms ease",
        ...style,
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {loading ? (
          <motion.span key="loading" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.12 }} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Spinner size={14} color="currentColor" />{loadingText}
          </motion.span>
        ) : (
          <motion.span key="content" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.12 }}>
            {children}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

/* ─── COPY BUTTON ───────────────────────────────────────────────────────
   Glassmorphic clipboard button with checkmark success animation + toast
────────────────────────────────────────────────────────────────────────── */
export function CopyBtn({ text, label = "Copy", style = {} }) {
  const [copied, setCopied] = useState(false);
  const toast = useToast();

  const handle = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      toast("Code copied to clipboard", "copy");
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      type="button"
      onClick={handle}
      aria-label={copied ? "Copied" : "Copy to clipboard"}
      style={{
        padding: "0.28rem 0.75rem",
        background: copied ? "rgba(52,211,153,0.12)" : "rgba(255,255,255,0.05)",
        border: `1px solid ${copied ? "rgba(52,211,153,0.35)" : "rgba(255,255,255,0.09)"}`,
        backdropFilter: "blur(12px)",
        borderRadius: 6,
        fontSize: 11,
        color: copied ? "#34d399" : "rgba(180,200,235,0.55)",
        cursor: "pointer",
        display: "inline-flex", alignItems: "center", gap: "0.35rem",
        fontFamily: "var(--font-mono)",
        transition: "all 150ms ease",
        ...style,
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span key="check" initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.7, opacity: 0 }} transition={{ duration: 0.12 }} style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
            <Check size={11} strokeWidth={2.5} /> copied
          </motion.span>
        ) : (
          <motion.span key="copy" initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.7, opacity: 0 }} transition={{ duration: 0.12 }} style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
            <Copy size={11} strokeWidth={2} /> {label}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

/* ─── ACCORDION ─────────────────────────────────────────────────────────
   Framer Motion animated accordion — snappy 150ms transitions
────────────────────────────────────────────────────────────────────────── */
export function Accordion({ items }) {
  const [open, setOpen] = useState(null);

  return (
    <div>
      {items.map((item, i) => (
        <div key={i} className="accordion-item">
          <button
            type="button"
            className="accordion-trigger"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            <span>{item.q}</span>
            <ChevronDown
              size={16}
              strokeWidth={2}
              className={`accordion-chevron${open === i ? " open" : ""}`}
            />
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                key="body"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                style={{ overflow: "hidden" }}
              >
                <div style={{ paddingBottom: "1rem", fontSize: 14, color: "var(--text2)", fontWeight: 300, lineHeight: 1.7 }}>
                  {item.a}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
