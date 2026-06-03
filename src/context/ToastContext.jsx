import { createContext, useCallback, useContext, useRef, useState } from "react";
import { CheckCircle, Info, XCircle, Clipboard } from "lucide-react";

const ToastCtx = createContext(null);
let _idCounter = 0;

const ICONS = {
  success: <CheckCircle size={14} color="#34d399" strokeWidth={2.5} />,
  info:    <Info       size={14} color="#60a5fa" strokeWidth={2.5} />,
  error:   <XCircle   size={14} color="#ef4444" strokeWidth={2.5} />,
  copy:    <Clipboard size={14} color="#a78bfa" strokeWidth={2.5} />,
};

const ACCENT = { success: "#34d399", info: "#60a5fa", error: "#ef4444", copy: "#a78bfa" };

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef({});

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, exiting: true } : t)));
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 200);
  }, []);

  const toast = useCallback((message, type = "info", duration = 3000) => {
    const id = ++_idCounter;
    setToasts((prev) => [...prev.slice(-4), { id, message, type, exiting: false }]);
    timers.current[id] = setTimeout(() => dismiss(id), duration);
    return id;
  }, [dismiss]);

  return (
    <ToastCtx.Provider value={toast}>
      {children}
      <div className="toast-container">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`toast${t.exiting ? " exiting" : ""}`}
            onClick={() => dismiss(t.id)}
            role="alert"
            aria-live="polite"
          >
            <span style={{ flexShrink: 0, display: "flex" }}>{ICONS[t.type] ?? ICONS.info}</span>
            <span style={{
              borderLeft: `2px solid ${ACCENT[t.type] ?? ACCENT.info}28`,
              paddingLeft: "0.65rem",
              lineHeight: 1.4,
            }}>
              {t.message}
            </span>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export const useToast = () => {
  const ctx = useContext(ToastCtx);
  if (!ctx) throw new Error("useToast must be inside ToastProvider");
  return ctx;
};
