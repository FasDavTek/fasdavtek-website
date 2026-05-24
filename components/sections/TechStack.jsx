"use client";
import { motion } from "framer-motion";

const techItems = [
  { name: ".NET", category: "Backend" },
  { name: "Node.js", category: "Backend" },
  { name: "Java", category: "Backend" },
  { name: "Python", category: "Backend" },
  { name: "Next.js", category: "Frontend" },
  { name: "React Native", category: "Mobile" },
  { name: "Flutter", category: "Mobile" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Redis", category: "Cache" },
  { name: "AWS", category: "Cloud" },
  { name: "CloudFormation", category: "Cloud" },
  { name: "Docker", category: "DevOps" },
  { name: "Kubernetes", category: "DevOps" },
  { name: "GitLab CI/CD", category: "DevOps" },
  { name: "OpenAI GPT-4", category: "AI" },
  { name: "Claude AI", category: "AI" },
  { name: "LangChain", category: "AI" },
  { name: "LangGraph", category: "AI" },
  { name: "Hugging Face", category: "AI" },
  { name: "Pinecone", category: "AI" },
  { name: "TensorFlow", category: "AI" },
  { name: "Paystack", category: "Payments" },
  { name: "Flutterwave", category: "Payments" },
  { name: "nginx", category: "Infrastructure" },
  { name: "Cloudflare", category: "CDN" },
  { name: "Supabase", category: "Database" },
];

const categoryColors = {
  AI: "#F46B00",
  Backend: "#6DC54A",
  Frontend: "#60A5FA",
  Mobile: "#A78BFA",
  Database: "#F59E0B",
  DevOps: "#34D399",
  Cloud: "#38BDF8",
  Infrastructure: "#8B5CF6",
  Payments: "#EC4899",
  Cache: "#F97316",
  CDN: "#06B6D4",
};

export default function TechStack() {
  const doubled = [...techItems, ...techItems];

  return (
    <section className="section" style={{ position: "relative", overflow: "hidden" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem", marginBottom: "3rem" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: "center" }}
        >
          <span className="chip chip-neutral" style={{ marginBottom: "1rem" }}>Tech Stack</span>
          <h2
            style={{
              fontFamily: "'Sora', system-ui, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
              marginBottom: "0.75rem",
            }}
          >
            We work with the tools
            <br />
            <span className="gradient-text">that ship real products.</span>
          </h2>
          <p style={{ color: "#8BA5A5", fontSize: "1rem" }}>
            From AI models to payment gateways. We pick the right tool for the job.
          </p>
        </motion.div>
      </div>

      {/* Fade edges */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: "50%",
          transform: "translateY(-50%)",
          width: "120px",
          height: "100%",
          background: "linear-gradient(90deg, #050A0A, transparent)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 0,
          top: "50%",
          transform: "translateY(-50%)",
          width: "120px",
          height: "100%",
          background: "linear-gradient(270deg, #050A0A, transparent)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      <div style={{ overflow: "hidden", position: "relative" }}>
        <div
          className="marquee-track"
          style={{ display: "flex", gap: "1rem", width: "max-content", padding: "0.5rem 0" }}
        >
          {doubled.map((tech, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.625rem",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "999px",
                padding: "0.5rem 1.25rem",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  background: categoryColors[tech.category] || "#8BA5A5",
                  flexShrink: 0,
                }}
              />
              <span style={{ color: "#FFFFFF", fontSize: "0.9rem", fontWeight: 500 }}>{tech.name}</span>
              <span
                style={{
                  color: categoryColors[tech.category] || "#546E7A",
                  fontSize: "0.7rem",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {tech.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
