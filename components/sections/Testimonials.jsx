"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "FasDavTek delivered a platform that transformed how our citizens access government services. The attention to security, performance, and user experience was exceptional from day one.",
    name: "Project Lead",
    company: "Licensa",
    initials: "PL",
    accent: "#F46B00",
    grad: "linear-gradient(135deg, #F46B00, #D45E00)",
  },
  {
    quote: "Working with the FasDavTek team was seamless. They understood our requirements and built a system that our members and employers genuinely love using.",
    name: "Product Manager",
    company: "NYSC Jobs",
    initials: "PM",
    accent: "#6DC54A",
    grad: "linear-gradient(135deg, #6DC54A, #3D9E20)",
  },
  {
    quote: "Their expertise in enterprise architecture and cloud infrastructure is unmatched. They think at scale from the very first planning session.",
    name: "Chief Technology Officer",
    company: "Enterprise Client",
    initials: "CTO",
    accent: "#2D7DD2",
    grad: "linear-gradient(135deg, #2D7DD2, #1A5BA8)",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="section" style={{ position: "relative", overflow: "hidden" }}>
      {/* Background: alternating section feel */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, transparent 0%, rgba(13,21,21,0.6) 50%, transparent 100%)",
        pointerEvents: "none",
      }} />
      <div className="pattern-grid pattern-fade" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />

      {/* Accent glow */}
      <div style={{
        position: "absolute", top: "30%", left: "50%",
        transform: "translateX(-50%)",
        width: "600px", height: "300px",
        background: "radial-gradient(ellipse, rgba(244,107,0,0.05) 0%, transparent 70%)",
        filter: "blur(60px)", pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <span style={{
            display: "inline-block", padding: "0.375rem 0.875rem", borderRadius: "999px",
            fontSize: "0.8125rem", fontWeight: 500,
            background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.09)",
            color: "#B0BEC5", marginBottom: "1.25rem",
          }}>What Clients Say</span>

          <h2 style={{
            fontFamily: "'Sora', system-ui, sans-serif", fontWeight: 800,
            fontSize: "clamp(1.875rem, 3.5vw, 2.75rem)",
            color: "#FFFFFF", letterSpacing: "-0.025em",
          }}>
            Trusted by teams that{" "}
            <span style={{
              background: "linear-gradient(135deg, #F46B00, #6DC54A)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>do not compromise.</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem" }} className="testimonials-grid">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              style={{
                background: "rgba(255,255,255,0.028)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "20px",
                overflow: "hidden",
                display: "flex", flexDirection: "column",
                transition: "border-color 0.25s, transform 0.25s",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = `${t.accent}44`; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              {/* Colour stripe top */}
              <div style={{ height: "4px", background: t.grad }} />

              <div style={{ padding: "1.75rem", flex: 1, display: "flex", flexDirection: "column" }}>
                {/* Quote icon */}
                <div style={{
                  width: "40px", height: "40px",
                  borderRadius: "10px",
                  background: `${t.accent}16`,
                  border: `1px solid ${t.accent}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: "1.25rem",
                }}>
                  <Quote size={18} strokeWidth={1.8} style={{ color: t.accent }} />
                </div>

                <p style={{
                  color: "#C4D4D8",
                  lineHeight: 1.8,
                  fontSize: "0.9375rem",
                  flex: 1,
                  fontStyle: "italic",
                }}>"{t.quote}"</p>

                {/* Author */}
                <div style={{
                  borderTop: "1px solid rgba(255,255,255,0.06)",
                  paddingTop: "1.25rem",
                  marginTop: "1.5rem",
                  display: "flex", alignItems: "center", gap: "0.875rem",
                }}>
                  {/* Avatar */}
                  <div style={{
                    width: "44px", height: "44px",
                    borderRadius: "50%",
                    background: t.grad,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "0.7rem",
                    fontWeight: 800,
                    color: "#FFFFFF",
                    flexShrink: 0,
                    boxShadow: `0 0 16px ${t.accent}40`,
                  }}>{t.initials}</div>
                  <div>
                    <div style={{ fontWeight: 600, color: "#FFFFFF", fontSize: "0.875rem" }}>{t.name}</div>
                    <div style={{ color: t.accent, fontSize: "0.8rem", fontWeight: 500, marginTop: "0.15rem" }}>{t.company}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 600px) and (max-width: 900px) { .testimonials-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 600px) { .testimonials-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
