"use client";
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react";

const inputStyle = {
  background: "rgba(255,255,255,0.045)",
  border: "1px solid rgba(255,255,255,0.09)",
  borderRadius: "12px",
  padding: "0.875rem 1.125rem",
  color: "#FFFFFF",
  fontSize: "0.9375rem",
  width: "100%",
  fontFamily: "inherit",
  outline: "none",
  transition: "border-color 0.2s, background 0.2s",
};

const contactDetails = [
  {
    Icon: Mail,
    label: "Email",
    value: "info@fasdavtek.com",
    href: "mailto:info@fasdavtek.com",
  },
  {
    Icon: Phone,
    label: "Phone",
    value: "+234 907 012 7163",
    href: "tel:+2349070127163",
  },
  {
    Icon: Phone,
    label: "Phone",
    value: "+234 806 236 0481",
    href: "tel:+2348062360481",
  },
  {
    Icon: MapPin,
    label: "Address",
    value: "4 Winnipeg Close off Panama, Maitama, Abuja FCT, Nigeria",
    href: "#",
  },
  {
    Icon: Clock,
    label: "Availability",
    value: "Available worldwide, 24/7",
    href: null,
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError("Please fill in all required fields.");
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
    <section id="contact" className="section" style={{ position: "relative" }}>
      <div className="pattern-cross pattern-fade" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }} />
      <div style={{
        position: "absolute", top: 0, left: "10%", right: "10%",
        height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent)",
        pointerEvents: "none",
      }} />

      {/* Ambient glow */}
      <div style={{
        position: "absolute", bottom: "0", left: "50%",
        transform: "translateX(-50%)",
        width: "700px", height: "400px",
        background: "radial-gradient(ellipse, rgba(244,107,0,0.05) 0%, transparent 65%)",
        filter: "blur(80px)", pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "4rem" }}
        >
          <span style={{
            display: "inline-block",
            padding: "0.375rem 0.875rem",
            borderRadius: "999px",
            fontSize: "0.8125rem",
            fontWeight: 500,
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.09)",
            color: "#B0BEC5",
            marginBottom: "1.25rem",
          }}>Get In Touch</span>

          <h2 style={{
            fontFamily: "'Sora', system-ui, sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 4vw, 3rem)",
            color: "#FFFFFF",
            lineHeight: 1.15,
            letterSpacing: "-0.025em",
            marginBottom: "0.875rem",
          }}>
            Let us build it{" "}
            <span style={{
              background: "linear-gradient(135deg, #F46B00, #6DC54A)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              together.
            </span>
          </h2>
          <p style={{ color: "#8BA5A5", fontSize: "1rem", maxWidth: "460px", lineHeight: 1.75 }}>
            Tell us what you are building and we will tell you exactly how we can help. No sales pitch, just a direct conversation with the people who will build it.
          </p>
        </motion.div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.5fr",
          gap: "3.5rem",
          alignItems: "start",
        }} className="contact-grid">

          {/* Left: contact details */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            {contactDetails.map(({ Icon, label, value, href }, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "1rem",
                  padding: "1.125rem 1.25rem",
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "14px",
                  transition: "border-color 0.2s, background 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(244,107,0,0.2)";
                  e.currentTarget.style.background = "rgba(244,107,0,0.03)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.025)";
                }}
              >
                <div style={{
                  width: "38px", height: "38px", flexShrink: 0,
                  borderRadius: "10px",
                  background: "rgba(244,107,0,0.1)",
                  border: "1px solid rgba(244,107,0,0.2)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Icon size={16} style={{ color: "#F46B00" }} strokeWidth={1.75} />
                </div>
                <div>
                  <div style={{ color: "#546E7A", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: "0.2rem" }}>
                    {label}
                  </div>
                  {href && href !== "#" ? (
                    <a href={href} style={{ color: "#B0BEC5", fontSize: "0.9rem", textDecoration: "none", lineHeight: 1.55 }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#F46B00")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#B0BEC5")}
                    >{value}</a>
                  ) : (
                    <span style={{ color: "#B0BEC5", fontSize: "0.9rem", lineHeight: 1.55 }}>{value}</span>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            style={{
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "20px",
              padding: "2.25rem",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* top accent */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: "2px",
              background: "linear-gradient(90deg, #F46B00, #6DC54A, transparent)",
            }} />

            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ textAlign: "center", padding: "3rem 1rem" }}
              >
                <div style={{
                  width: "64px", height: "64px",
                  borderRadius: "50%",
                  background: "rgba(109,197,74,0.12)",
                  border: "1px solid rgba(109,197,74,0.3)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 1.5rem",
                }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6DC54A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: "#FFFFFF", marginBottom: "0.625rem", fontSize: "1.125rem" }}>
                  Message received
                </h3>
                <p style={{ color: "#8BA5A5", fontSize: "0.9375rem", lineHeight: 1.7, maxWidth: "280px", margin: "0 auto 2rem" }}>
                  We will review your enquiry and respond within 24 hours.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name: "", email: "", company: "", message: "" }); }}
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "999px",
                    padding: "0.625rem 1.5rem",
                    color: "#B0BEC5",
                    cursor: "pointer",
                    fontSize: "0.875rem",
                    fontFamily: "inherit",
                    transition: "border-color 0.2s, color 0.2s",
                  }}
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.125rem" }}>
                <h3 style={{
                  fontFamily: "'Sora', sans-serif",
                  fontWeight: 700,
                  fontSize: "1.125rem",
                  color: "#FFFFFF",
                  marginBottom: "0.25rem",
                }}>Start a conversation</h3>
                <p style={{ color: "#546E7A", fontSize: "0.875rem", lineHeight: 1.6, marginBottom: "0.5rem" }}>
                  Describe your project and we will come back with a clear plan.
                </p>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }} className="form-row">
                  <div>
                    <label style={{ display: "block", color: "#546E7A", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                      Name *
                    </label>
                    <input
                      name="name" type="text" placeholder="Your name"
                      value={form.name} onChange={handleChange} required
                      style={inputStyle}
                      onFocus={(e) => { e.target.style.borderColor = "rgba(244,107,0,0.4)"; e.target.style.background = "rgba(255,255,255,0.06)"; }}
                      onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.09)"; e.target.style.background = "rgba(255,255,255,0.045)"; }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", color: "#546E7A", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                      Email *
                    </label>
                    <input
                      name="email" type="email" placeholder="you@company.com"
                      value={form.email} onChange={handleChange} required
                      style={inputStyle}
                      onFocus={(e) => { e.target.style.borderColor = "rgba(244,107,0,0.4)"; e.target.style.background = "rgba(255,255,255,0.06)"; }}
                      onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.09)"; e.target.style.background = "rgba(255,255,255,0.045)"; }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", color: "#546E7A", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                    Company / Organisation
                  </label>
                  <input
                    name="company" type="text" placeholder="Optional"
                    value={form.company} onChange={handleChange}
                    style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = "rgba(244,107,0,0.4)"; e.target.style.background = "rgba(255,255,255,0.06)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.09)"; e.target.style.background = "rgba(255,255,255,0.045)"; }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", color: "#546E7A", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                    What are you building? *
                  </label>
                  <textarea
                    name="message"
                    placeholder="Describe your project, the problem you are trying to solve, or where you are stuck..."
                    value={form.message} onChange={handleChange} required
                    rows={5}
                    style={{ ...inputStyle, resize: "vertical", minHeight: "120px" }}
                    onFocus={(e) => { e.target.style.borderColor = "rgba(244,107,0,0.4)"; e.target.style.background = "rgba(255,255,255,0.06)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.09)"; e.target.style.background = "rgba(255,255,255,0.045)"; }}
                  />
                </div>

                {error && (
                  <p style={{ color: "#F87171", fontSize: "0.8375rem", margin: 0, display: "flex", alignItems: "center", gap: "0.375rem" }}>
                    <span>!</span> {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    background: loading ? "rgba(244,107,0,0.5)" : "#F46B00",
                    color: "#FFFFFF",
                    fontWeight: 600,
                    fontSize: "0.9375rem",
                    padding: "1rem 1.5rem",
                    borderRadius: "12px",
                    border: "none",
                    cursor: loading ? "not-allowed" : "pointer",
                    fontFamily: "inherit",
                    transition: "background 0.2s, box-shadow 0.2s",
                    marginTop: "0.25rem",
                  }}
                  onMouseEnter={(e) => { if (!loading) { e.currentTarget.style.background = "#FF7A1A"; e.currentTarget.style.boxShadow = "0 0 24px rgba(244,107,0,0.35)"; } }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = loading ? "rgba(244,107,0,0.5)" : "#F46B00"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <Send size={16} strokeWidth={2} />
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
        @media (max-width: 580px) {
          .form-row { grid-template-columns: 1fr !important; }
        }
        input::placeholder, textarea::placeholder { color: #3D5A60; }
      `}</style>
    </section>
  );
}
