"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Server,
  Smartphone,
  Bot,
  CreditCard,
  Layers,
  Mic2,
  Cloud,
  Wifi,
  LineChart,
} from "lucide-react";

const services = [
  {
    Icon: Server,
    title: "Enterprise Software Development",
    desc: "Mission-critical systems built on .NET, Node.js and PostgreSQL. Clean Architecture from the ground up, not bolted on over time.",
    accent: "#F46B00",
  },
  {
    Icon: Smartphone,
    title: "Mobile and Web Applications",
    desc: "Native iOS and Android, cross-platform React Native, and modern web applications. End-to-end from design through to App Store delivery.",
    accent: "#6DC54A",
  },
  {
    Icon: Bot,
    title: "AI Agents and LLM Integration",
    desc: "Production-grade AI: conversational agents, RAG pipelines, document intelligence and workflow automation wired into your existing systems.",
    accent: "#F46B00",
  },
  {
    Icon: CreditCard,
    title: "Fintech and Payment Systems",
    desc: "Paystack, Flutterwave, virtual accounts, card tokenisation, USSD flows and full financial ledgers. We have built core banking connectors.",
    accent: "#6DC54A",
  },
  {
    Icon: Layers,
    title: "Blockchain and Web3 Development",
    desc: "Token engineering, smart contracts and on-chain infrastructure. Part of the team that built the Navix token and its supporting ecosystem.",
    accent: "#F46B00",
  },
  {
    Icon: Mic2,
    title: "Intelligent Voice Automation",
    desc: "LLM-powered IVR that understands natural language. Conversational flows for support, scheduling and identity verification. No rigid menu trees.",
    accent: "#6DC54A",
  },
  {
    Icon: Cloud,
    title: "Cloud Infrastructure and DevOps",
    desc: "AWS, Docker, CI/CD, nginx and Redis. We design, deploy and maintain the infrastructure layer your product depends on at any scale.",
    accent: "#F46B00",
  },
  {
    Icon: Wifi,
    title: "IoT and Connected Systems",
    desc: "Device connectivity, real-time data pipelines and edge compute. From the sensor to the dashboard with every integration handled.",
    accent: "#6DC54A",
  },
  {
    Icon: LineChart,
    title: "Technical Consulting and AI Strategy",
    desc: "We audit your current setup, identify where AI creates real business value, and hand you a roadmap you can act on immediately.",
    accent: "#F46B00",
  },
];

function ServiceCard({ service, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { Icon, title, desc, accent } = service;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="service-card"
      style={{
        position: "relative",
        background: "rgba(255,255,255,0.022)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "18px",
        padding: "2rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        overflow: "hidden",
        transition: "border-color 0.3s, transform 0.3s, box-shadow 0.3s",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `${accent}44`;
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = `0 16px 48px -12px ${accent}22`;
        e.currentTarget.querySelector(".svc-icon-wrap").style.background = `${accent}18`;
        e.currentTarget.querySelector(".svc-icon-wrap").style.borderColor = `${accent}44`;
        e.currentTarget.querySelector(".svc-icon").style.color = accent;
        e.currentTarget.querySelector(".svc-glow").style.opacity = "1";
        e.currentTarget.querySelector(".svc-underline").style.opacity = "1";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.querySelector(".svc-icon-wrap").style.background = "rgba(255,255,255,0.05)";
        e.currentTarget.querySelector(".svc-icon-wrap").style.borderColor = "rgba(255,255,255,0.08)";
        e.currentTarget.querySelector(".svc-icon").style.color = "#546E7A";
        e.currentTarget.querySelector(".svc-glow").style.opacity = "0";
        e.currentTarget.querySelector(".svc-underline").style.opacity = "0";
      }}
    >
      {/* corner glow */}
      <div
        className="svc-glow"
        style={{
          position: "absolute",
          top: 0, left: 0, right: 0,
          height: "120px",
          background: `radial-gradient(ellipse at top left, ${accent}14 0%, transparent 70%)`,
          opacity: 0,
          transition: "opacity 0.4s",
          pointerEvents: "none",
        }}
      />

      {/* icon */}
      <div
        className="svc-icon-wrap"
        style={{
          width: "52px", height: "52px",
          borderRadius: "14px",
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.08)",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
          transition: "background 0.3s, border-color 0.3s",
        }}
      >
        <Icon className="svc-icon" size={24} strokeWidth={1.5}
          style={{ color: "#546E7A", transition: "color 0.3s" }} />
      </div>

      <h3 style={{
        fontFamily: "'Sora', system-ui, sans-serif",
        fontWeight: 700,
        fontSize: "1rem",
        color: "#FFFFFF",
        lineHeight: 1.35,
        letterSpacing: "-0.01em",
      }}>{title}</h3>

      <p style={{ color: "#6B8A90", fontSize: "0.8875rem", lineHeight: 1.75, flex: 1 }}>{desc}</p>

      {/* Subtle bottom accent line on hover */}
      <div className="svc-underline" style={{
        height: "2px", borderRadius: "2px",
        background: `linear-gradient(90deg, ${accent}, transparent)`,
        marginTop: "auto",
        opacity: 0,
        transition: "opacity 0.3s",
      }} />
    </motion.div>
  );
}

export default function Services() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section id="services" className="section" style={{ position: "relative" }}>
      {/* Dot pattern background */}
      <div className="pattern-dots pattern-fade" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }} />

      {/* ambient blobs */}
      <div style={{
        position: "absolute", top: "20%", right: "-10%",
        width: "600px", height: "600px",
        background: "radial-gradient(ellipse, rgba(109,197,74,0.05) 0%, transparent 65%)",
        filter: "blur(80px)", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "10%", left: "-8%",
        width: "500px", height: "500px",
        background: "radial-gradient(ellipse, rgba(244,107,0,0.04) 0%, transparent 65%)",
        filter: "blur(80px)", pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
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
          }}>What We Build</span>

          <h2 style={{
            fontFamily: "'Sora', system-ui, sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 4vw, 3rem)",
            color: "#FFFFFF",
            lineHeight: 1.15,
            letterSpacing: "-0.025em",
            marginBottom: "0.875rem",
          }}>
            Full-stack capability.{" "}
            <span style={{
              background: "linear-gradient(135deg, #F46B00, #6DC54A)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Zero gaps.
            </span>
          </h2>
          <p style={{ color: "#8BA5A5", fontSize: "1rem", maxWidth: "520px", lineHeight: 1.7 }}>
            Every capability you need, in-house. We cover the full spectrum of modern software delivery. No outsourcing the hard parts.
          </p>
        </motion.div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1.25rem",
        }} className="services-grid">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .services-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .services-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
