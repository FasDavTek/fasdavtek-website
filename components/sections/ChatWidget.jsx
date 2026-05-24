"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const firstInputRef = useRef(null);

  useEffect(() => {
    if (open && firstInputRef.current) {
      setTimeout(() => firstInputRef.current?.focus(), 100);
    }
  }, [open]);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSent(true);
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Something went wrong. Please email us directly.");
      }
    } catch {
      setError("Network error. Please email info@fasdavtek.com directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 200 }}
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          bottom: "2rem",
          right: "2rem",
          zIndex: 200,
          width: "56px",
          height: "56px",
          borderRadius: "50%",
          background: open ? "#152020" : "linear-gradient(135deg, #F46B00, #D45E00)",
          border: open ? "1px solid rgba(255,255,255,0.1)" : "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: open ? "none" : "0 0 30px rgba(244,107,0,0.35)",
          transition: "background 0.2s, box-shadow 0.2s",
        }}
        aria-label={open ? "Close contact form" : "Open contact form"}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.svg key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              width="20" height="20" viewBox="0 0 24 24"
              fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </motion.svg>
          ) : (
            <motion.svg key="chat"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.15 }}
              width="22" height="22" viewBox="0 0 24 24"
              fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            style={{
              position: "fixed",
              bottom: "6.5rem",
              right: "2rem",
              zIndex: 199,
              width: "360px",
              background: "#0D1515",
              border: "1px solid rgba(255,255,255,0.09)",
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 25px 60px rgba(0,0,0,0.5), 0 0 30px rgba(244,107,0,0.06)",
            }}
          >
            {/* Header */}
            <div style={{
              padding: "1.25rem 1.5rem",
              background: "linear-gradient(135deg, rgba(244,107,0,0.12), rgba(109,197,74,0.06))",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              display: "flex",
              alignItems: "center",
              gap: "0.875rem",
            }}>
              <div style={{
                width: "38px", height: "38px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #F46B00, #6DC54A)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1.125rem",
              }}>⚡</div>
              <div>
                <div style={{ fontWeight: 700, color: "#FFFFFF", fontSize: "0.9375rem" }}>FasDavTek</div>
                <div style={{ color: "#6DC54A", fontSize: "0.775rem", display: "flex", alignItems: "center", gap: "0.375rem" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#6DC54A", display: "inline-block" }} />
                  Available now
                </div>
              </div>
            </div>

            {/* Body */}
            <div style={{ padding: "1.5rem" }} id="contact">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ textAlign: "center", padding: "2rem 0" }}
                >
                  <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>✅</div>
                  <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: "#FFFFFF", marginBottom: "0.5rem", fontSize: "1rem" }}>
                    Message sent
                  </h3>
                  <p style={{ color: "#8BA5A5", fontSize: "0.875rem", lineHeight: 1.65 }}>
                    We will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: "", email: "", message: "" }); }}
                    style={{
                      marginTop: "1.5rem",
                      background: "none",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "8px",
                      padding: "0.5rem 1rem",
                      color: "#B0BEC5",
                      cursor: "pointer",
                      fontSize: "0.875rem",
                      fontFamily: "inherit",
                    }}
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <>
                  <p style={{ color: "#8BA5A5", fontSize: "0.875rem", marginBottom: "1.25rem", lineHeight: 1.65 }}>
                    What are you trying to build? We reply within 24 hours.
                  </p>
                  <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                    <input ref={firstInputRef} name="name" type="text" placeholder="Your name"
                      value={form.name} onChange={handleChange} required style={inputStyle} />
                    <input name="email" type="email" placeholder="Your email"
                      value={form.email} onChange={handleChange} required style={inputStyle} />
                    <textarea name="message" placeholder="Tell us what you are working on..."
                      value={form.message} onChange={handleChange} required
                      rows={4} style={{ ...inputStyle, resize: "vertical", minHeight: "96px" }} />
                    {error && <p style={{ color: "#F87171", fontSize: "0.8125rem", margin: 0 }}>{error}</p>}
                    <button type="submit" disabled={loading} style={{
                      background: loading ? "#8B4000" : "#F46B00",
                      color: "#FFFFFF",
                      fontWeight: 600,
                      fontSize: "0.9375rem",
                      padding: "0.875rem",
                      borderRadius: "10px",
                      border: "none",
                      cursor: loading ? "not-allowed" : "pointer",
                      fontFamily: "inherit",
                      transition: "background 0.2s",
                    }}>
                      {loading ? "Sending..." : "Send Message"}
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const inputStyle = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.09)",
  borderRadius: "10px",
  padding: "0.75rem 1rem",
  color: "#FFFFFF",
  fontSize: "0.875rem",
  width: "100%",
  fontFamily: "inherit",
  transition: "border-color 0.2s",
};
