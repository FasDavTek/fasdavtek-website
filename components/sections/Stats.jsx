"use client";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Trophy, Users, Layers, Headphones } from "lucide-react";

const stats = [
  { value: 10, suffix: "+", label: "Years Building", sublabel: "In operation since 2016", Icon: Trophy, color: "#F46B00" },
  { value: 50, suffix: "+", label: "Enterprise Clients", sublabel: "Across Nigeria and beyond", Icon: Users, color: "#6DC54A" },
  { value: 6, suffix: "+", label: "Platforms Shipped", sublabel: "In production today", Icon: Layers, color: "#F46B00" },
  { value: 24, suffix: "/7", label: "Support", sublabel: "Always available", Icon: Headphones, color: "#6DC54A" },
];

function Counter({ value, suffix }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const hasRun = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true;
          let start = 0;
          const step = (timestamp) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / 1800, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.floor(eased * value));
            if (progress < 1) requestAnimationFrame(step);
            else setDisplay(value);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{display}{suffix}</span>;
}

export default function Stats() {
  return (
    <section style={{ padding: "5rem 0", position: "relative", overflow: "hidden" }}>
      {/* Cross-grid pattern */}
      <div className="pattern-grid pattern-fade" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, transparent 0%, rgba(244,107,0,0.03) 50%, transparent 100%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        pointerEvents: "none",
      }} />

      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 1.5rem",
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        position: "relative",
        zIndex: 1,
      }} className="stats-grid">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            style={{
              textAlign: "center",
              padding: "2.5rem 1rem",
              borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
              position: "relative",
              overflow: "hidden",
            }}
            className="stat-item"
          >
            {/* Large decorative icon background */}
            <stat.Icon
              size={80} strokeWidth={0.8}
              style={{
                position: "absolute", bottom: -8, right: -8,
                color: stat.color, opacity: 0.06,
                pointerEvents: "none",
              }}
            />
            {/* Small icon above number */}
            <div style={{
              width: "40px", height: "40px",
              borderRadius: "12px",
              background: `${stat.color}14`,
              border: `1px solid ${stat.color}28`,
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 1rem",
            }}>
              <stat.Icon size={18} strokeWidth={1.75} style={{ color: stat.color }} />
            </div>
            <div style={{
              fontFamily: "'Sora', system-ui, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
              background: "linear-gradient(135deg, #F46B00, #6DC54A)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              lineHeight: 1,
              marginBottom: "0.625rem",
            }}>
              <Counter value={stat.value} suffix={stat.suffix} />
            </div>
            <div style={{ color: "#FFFFFF", fontWeight: 600, fontSize: "1rem", marginBottom: "0.3rem" }}>
              {stat.label}
            </div>
            <div style={{ color: "#546E7A", fontSize: "0.8125rem" }}>{stat.sublabel}</div>
          </motion.div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .stat-item { border-right: none !important; border-bottom: 1px solid rgba(255,255,255,0.05); }
          .stat-item:nth-child(odd) { border-right: 1px solid rgba(255,255,255,0.05) !important; }
          .stat-item:last-child, .stat-item:nth-last-child(2) { border-bottom: none; }
        }
        @media (max-width: 480px) {
          .stats-grid { grid-template-columns: 1fr !important; }
          .stat-item { border-right: none !important; }
        }
      `}</style>
    </section>
  );
}
