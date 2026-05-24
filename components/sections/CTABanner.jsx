"use client";
import { motion } from "framer-motion";

export default function CTABanner() {
  return (
    <section style={{ padding: "7.5rem 0", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(135deg, rgba(244,107,0,0.06) 0%, rgba(109,197,74,0.04) 100%)",
        borderTop: "1px solid rgba(244,107,0,0.1)",
        borderBottom: "1px solid rgba(109,197,74,0.08)",
      }} />
      <div style={{
        position: "absolute", top: "50%", left: "15%",
        transform: "translateY(-50%)",
        width: "400px", height: "300px",
        background: "radial-gradient(ellipse, rgba(244,107,0,0.1) 0%, transparent 70%)",
        filter: "blur(40px)", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", top: "50%", right: "15%",
        transform: "translateY(-50%)",
        width: "350px", height: "300px",
        background: "radial-gradient(ellipse, rgba(109,197,74,0.08) 0%, transparent 70%)",
        filter: "blur(40px)", pointerEvents: "none",
      }} />

      <div style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "0 1.5rem",
        textAlign: "center",
        position: "relative",
        zIndex: 1,
      }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <h2 style={{
            fontFamily: "'Sora', system-ui, sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 5vw, 3.25rem)",
            color: "#FFFFFF",
            lineHeight: 1.15,
            letterSpacing: "-0.03em",
            marginBottom: "1.25rem",
          }}>
            Ready to build something<br />
            <span style={{
              background: "linear-gradient(135deg, #F46B00, #6DC54A)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              that actually works at scale?
            </span>
          </h2>

          <p style={{
            color: "#8BA5A5",
            fontSize: "1.0625rem",
            lineHeight: 1.75,
            marginBottom: "2.5rem",
            maxWidth: "520px",
            margin: "0 auto 2.5rem",
          }}>
            We have built platforms for Nigeria's biggest institutions. Let us talk about what we can build for yours.
          </p>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/#contact" style={{
              display: "inline-flex", alignItems: "center",
              background: "#F46B00",
              color: "#FFFFFF",
              fontWeight: 600, fontSize: "1rem",
              padding: "1rem 2.25rem",
              borderRadius: "999px",
              textDecoration: "none",
              transition: "all 0.2s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#FF7A1A"; e.currentTarget.style.boxShadow = "0 0 30px rgba(244,107,0,0.4)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#F46B00"; e.currentTarget.style.boxShadow = "none"; }}
            >
              Start a Project
            </a>
            <a href="mailto:info@fasdavtek.com" style={{
              display: "inline-flex", alignItems: "center",
              background: "transparent",
              color: "#B0BEC5",
              fontWeight: 500, fontSize: "1rem",
              padding: "1rem 2.25rem",
              borderRadius: "999px",
              textDecoration: "none",
              border: "1px solid rgba(255,255,255,0.12)",
              transition: "all 0.2s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#F46B00"; e.currentTarget.style.color = "#F46B00"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "#B0BEC5"; }}
            >
              Email us directly
            </a>
          </div>

          <div style={{
            marginTop: "3rem",
            display: "flex",
            gap: "2rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}>
            {[
              { icon: "🌍", label: "Available globally" },
              { icon: "⏰", label: "24/7 Support" },
              { icon: "✉️", label: "info@fasdavtek.com" },
              { icon: "📍", label: "4 Winnipeg Close, Maitama, Abuja" },
            ].map((item) => (
              <div key={item.label} style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#546E7A", fontSize: "0.875rem" }}>
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
