"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

// transparent: true = has alpha channel, invert to white on dark bg
// opaque: false = JPEG / white bg, shown in a contained white pill
const clients = [
  { name: "Central Bank of Nigeria", file: "cbn.png", transparent: true },
  { name: "Access Bank", file: "access-bank.png", transparent: true },
  { name: "NYSC", file: "nysc.png", transparent: true },
  { name: "Licensa", file: "licensa.svg", transparent: true, isSvg: true },
  { name: "Dragnet Solutions", file: "dragnet.png", transparent: true },
  { name: "PredictGalore", file: "predictgalore.png", transparent: true },
  { name: "Reference Me", file: "refme-logo.svg", transparent: true, isSvg: true },
  { name: "Kerildbert Holdings", file: "keril.png", transparent: true },
  { name: "Sigma Pensions", file: "sigma.jpeg", transparent: false },
  { name: "Lifeline Australia", file: "lifeline.svg", transparent: true, isWhiteSvg: true },
  { name: "Gr8jobs Nigeria", file: "gr8.jpeg", transparent: false },
  { name: "Agric Research Council", file: "arcn.svg", transparent: false },
];

function LogoCard({ client }) {
  const getImgStyle = () => {
    if (client.isWhiteSvg) return { objectFit: "contain", opacity: 0.8 };
    if (client.transparent) return { objectFit: "contain", filter: "brightness(0) invert(1)", opacity: 0.7 };
    return { objectFit: "contain" };
  };

  return (
    <div
      style={{
        flexShrink: 0,
        width: "180px",
        height: "80px",
        borderRadius: "14px",
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.45rem",
        padding: "0.75rem 1.125rem",
        transition: "background 0.3s, border-color 0.3s, transform 0.25s",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "rgba(255,255,255,0.07)";
        e.currentTarget.style.borderColor = "rgba(244,107,0,0.3)";
        e.currentTarget.style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "rgba(255,255,255,0.04)";
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {client.transparent ? (
        <div style={{ position: "relative", width: "108px", height: "42px" }}>
          <Image
            src={`/images/clients/${client.file}`}
            alt={client.name}
            fill
            sizes="108px"
            style={getImgStyle()}
          />
        </div>
      ) : (
        <div style={{
          background: "rgba(255,255,255,0.9)",
          borderRadius: "8px",
          width: "108px",
          height: "42px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          flexShrink: 0,
        }}>
          <Image
            src={`/images/clients/${client.file}`}
            alt={client.name}
            fill
            sizes="108px"
            style={{ objectFit: "contain", borderRadius: "6px", padding: "4px" }}
          />
        </div>
      )}

      <span style={{
        color: "#3D5560",
        fontSize: "0.6rem",
        fontWeight: 600,
        letterSpacing: "0.07em",
        textAlign: "center",
        lineHeight: 1.2,
        textTransform: "uppercase",
        maxWidth: "150px",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
      }}>{client.name}</span>
    </div>
  );
}

export default function Clients() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  // Duplicate enough times for seamless loop
  const track = [...clients, ...clients, ...clients];

  return (
    <section className="section" style={{ position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute", top: 0, left: "10%", right: "10%",
        height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem 3.5rem", position: "relative", zIndex: 1 }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "3.5rem" }}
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
          }}>Our Clients</span>

          <h2 style={{
            fontFamily: "'Sora', system-ui, sans-serif",
            fontWeight: 800,
            fontSize: "clamp(1.875rem, 3.5vw, 2.75rem)",
            color: "#FFFFFF",
            letterSpacing: "-0.025em",
            lineHeight: 1.2,
            marginBottom: "0.875rem",
          }}>
            Trusted by institutions that{" "}
            <span style={{
              background: "linear-gradient(135deg, #F46B00, #6DC54A)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              set the standard.
            </span>
          </h2>
          <p style={{ color: "#8BA5A5", fontSize: "1rem", maxWidth: "480px", margin: "0 auto", lineHeight: 1.7 }}>
            From Nigeria's central bank to international organisations, we build software that institutions depend on.
          </p>
        </motion.div>
      </div>

      {/* Single marquee — full bleed */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{ position: "relative" }}
      >
        {/* Edge fade masks */}
        <div style={{
          position: "absolute", left: 0, top: 0, bottom: 0, width: "160px", zIndex: 2,
          background: "linear-gradient(90deg, #050A0A 30%, transparent)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", right: 0, top: 0, bottom: 0, width: "160px", zIndex: 2,
          background: "linear-gradient(270deg, #050A0A 30%, transparent)",
          pointerEvents: "none",
        }} />

        <div style={{ overflow: "hidden" }}>
          <div style={{
            display: "flex",
            gap: "1rem",
            width: "max-content",
            animation: "clientMarquee 40s linear infinite",
            paddingBottom: "0.25rem",
          }}>
            {track.map((c, i) => (
              <LogoCard key={`${c.name}-${i}`} client={c} />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Stat strip */}
      <div style={{ maxWidth: "1200px", margin: "3.5rem auto 0", padding: "0 1.5rem" }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{
            display: "flex",
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: "16px",
            overflow: "hidden",
            flexWrap: "wrap",
          }}
          className="client-stat-strip"
        >
          {[
            { value: "50+", label: "Enterprise clients" },
            { value: "10+", label: "Years delivering" },
            { value: "100%", label: "Retention on key accounts" },
            { value: "6+", label: "Platforms in production" },
          ].map((stat, i, arr) => (
            <div key={i} style={{
              textAlign: "center",
              flex: 1,
              minWidth: "130px",
              padding: "1.5rem 1rem",
              borderRight: i < arr.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
            }}>
              <div style={{
                fontFamily: "'Sora', sans-serif",
                fontWeight: 800,
                fontSize: "1.5rem",
                background: "linear-gradient(135deg, #F46B00, #FFAA44)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                lineHeight: 1,
                marginBottom: "0.3rem",
              }}>{stat.value}</div>
              <div style={{ color: "#546E7A", fontSize: "0.8rem", fontWeight: 500 }}>{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @keyframes clientMarquee {
          from { transform: translateX(0); }
          to { transform: translateX(calc(-100% / 3)); }
        }
        @media (max-width: 640px) {
          .client-stat-strip > div { border-right: none !important; border-bottom: 1px solid rgba(255,255,255,0.06); }
          .client-stat-strip > div:last-child { border-bottom: none !important; }
        }
      `}</style>
    </section>
  );
}
