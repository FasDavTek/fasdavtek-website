"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="section" style={{ position: "relative" }}>
      <div className="pattern-grid pattern-fade" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }} />
      <div style={{
        position: "absolute",
        top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: "700px", height: "400px",
        background: "radial-gradient(ellipse, rgba(244,107,0,0.04) 0%, transparent 70%)",
        filter: "blur(60px)", pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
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
          }}>About Us</span>

          <h2 style={{
            fontFamily: "'Sora', system-ui, sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 4vw, 3rem)",
            color: "#FFFFFF",
            lineHeight: 1.15,
            letterSpacing: "-0.025em",
          }}>
            Reaching beyond limits,{" "}
            <span style={{
              background: "linear-gradient(135deg, #F46B00, #6DC54A)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              delivering real results.
            </span>
          </h2>
        </motion.div>

        {/* Main grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: "5rem",
          alignItems: "start",
          marginBottom: "5rem",
        }} className="about-main-grid">

          {/* Left: company description */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <p style={{ color: "#B0BEC5", lineHeight: 1.85, fontSize: "1rem" }}>
                FasDavTek is a leading Information Technology solution provider. We focus on consultative and business requirements in the IT services we offer, strategically enhancing our clients' businesses with the right technology through diverse expertise and a deep understanding of each client's vision.
              </p>
              <p style={{ color: "#8BA5A5", lineHeight: 1.85, fontSize: "0.9375rem" }}>
                Our core capabilities span infrastructure and IT consulting, enterprise software development, AI integration, fintech systems, blockchain engineering and ongoing software support. We have been delivering since 2016, building platforms for some of Nigeria's most recognised institutions.
              </p>
              <p style={{ color: "#8BA5A5", lineHeight: 1.85, fontSize: "0.9375rem" }}>
                We are not a body shop. Every engagement is consultative. We understand your business first, then we build the technology that fits it precisely.
              </p>
            </div>

            <div style={{ marginTop: "2.25rem", display: "flex", gap: "0.875rem", flexWrap: "wrap", alignItems: "center" }}>
              <a href="/#contact" style={{
                display: "inline-flex", alignItems: "center",
                background: "#F46B00",
                color: "#FFFFFF",
                fontWeight: 600, fontSize: "0.9375rem",
                padding: "0.875rem 1.75rem",
                borderRadius: "999px",
                textDecoration: "none",
                transition: "all 0.2s",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#FF7A1A"; e.currentTarget.style.boxShadow = "0 0 30px rgba(244,107,0,0.35)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "#F46B00"; e.currentTarget.style.boxShadow = "none"; }}
              >
                Work with us
              </a>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#546E7A", fontSize: "0.875rem" }}>
                <span style={{ color: "#6DC54A", fontSize: "0.6rem" }}>●</span>
                Available worldwide · 24/7
              </div>
            </div>
          </motion.div>

          {/* Right: mission + vision cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {[
              {
                label: "Our Mission",
                accent: "#F46B00",
                text: "To provide effective IT solutions that solve complex technology problems for businesses. We work towards being more than just another IT company by reaching beyond limits to deliver an exceptional service every time.",
              },
              {
                label: "Our Vision",
                accent: "#6DC54A",
                text: "Reaching beyond limits to provide effective IT services at the easiest reach of every business and institution we serve.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "16px",
                  padding: "1.75rem",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: "2px",
                  background: `linear-gradient(90deg, ${item.accent}, transparent)`,
                }} />
                <h4 style={{
                  fontFamily: "'Sora', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.8125rem",
                  color: item.accent,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: "0.875rem",
                }}>{item.label}</h4>
                <p style={{ color: "#8BA5A5", fontSize: "0.9375rem", lineHeight: 1.75 }}>{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Capability pillars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p style={{
            color: "#546E7A",
            fontSize: "0.75rem",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: "1.25rem",
          }}>Core Capabilities</p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            {[
              "Infrastructure and IT Consulting",
              "Enterprise Software Development",
              "Web and Mobile Applications",
              "AI Agents and LLM Integration",
              "Fintech and Payment Systems",
              "Blockchain and Web3",
              "IT Security Solutions",
              "Voice and Chatbot Services",
              "IoT and Connected Systems",
              "DevOps and Cloud Infrastructure",
            ].map((cap) => (
              <span key={cap} style={{
                padding: "0.5rem 1rem",
                borderRadius: "999px",
                fontSize: "0.8125rem",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "#8BA5A5",
                fontWeight: 500,
              }}>{cap}</span>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-main-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}
