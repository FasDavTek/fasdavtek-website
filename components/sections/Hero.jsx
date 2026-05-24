"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

// ─── Animated canvas: particle network + signal pulses ──────────────────────
function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let particles = [];
    let pulses = []; // travelling signals along edges

    const ORANGE = { r: 244, g: 107, b: 0 };

    const rgba = ({ r, g, b }, a) => `rgba(${r},${g},${b},${a})`;

    function resize() {
      canvas.width  = canvas.offsetWidth  * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }

    function w() { return canvas.offsetWidth; }
    function h() { return canvas.offsetHeight; }

    function makeParticle() {
      const roll = Math.random();
      const accent = roll < 0.10 ? ORANGE : null;
      return {
        x: Math.random() * w(),
        y: Math.random() * h(),
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: accent ? Math.random() * 1.5 + 1.5 : Math.random() * 1 + 0.8,
        accent,
        phase: Math.random() * Math.PI * 2,
      };
    }

    function initParticles() {
      const density = Math.floor((w() * h()) / 10000);
      const count   = Math.max(40, Math.min(density, 110));
      particles = Array.from({ length: count }, makeParticle);
    }

    // Spawn a travelling pulse along a random edge between two close particles
    function maybeSpawnPulse() {
      if (pulses.length >= 12 || Math.random() > 0.02) return;
      const a = particles[Math.floor(Math.random() * particles.length)];
      const b = particles[Math.floor(Math.random() * particles.length)];
      if (a === b) return;
      const dx = b.x - a.x, dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 60 || dist > 200) return;
      pulses.push({ ax: a.x, ay: a.y, bx: b.x, by: b.y, t: 0, color: ORANGE });
    }

    function draw() {
      const cw = w(), ch = h();
      ctx.clearRect(0, 0, cw, ch);

      const MAX_DIST = 160;
      const t = Date.now() * 0.001;

      // ── Connections ──────────────────────────────────────────────────
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = b.x - a.x, dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist >= MAX_DIST) continue;
          const alpha = (1 - dist / MAX_DIST) * 0.12;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }

      // ── Signal pulses ────────────────────────────────────────────────
      maybeSpawnPulse();
      pulses = pulses.filter(p => p.t < 1);
      for (const p of pulses) {
        p.t += 0.012;
        const px = p.ax + (p.bx - p.ax) * p.t;
        const py = p.ay + (p.by - p.ay) * p.t;
        const alpha = Math.sin(p.t * Math.PI); // fade in + out
        // Trail
        const t = Math.min(1, Math.max(0, p.t));
        const grad = ctx.createLinearGradient(p.ax, p.ay, p.bx, p.by);
        grad.addColorStop(Math.max(0, t - 0.25), "transparent");
        grad.addColorStop(t, rgba(p.color, alpha * 0.5));
        grad.addColorStop(Math.min(1, t + 0.01), "transparent");
        ctx.beginPath();
        ctx.moveTo(p.ax, p.ay);
        ctx.lineTo(p.bx, p.by);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        // Dot at head
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = rgba(p.color, alpha);
        ctx.fill();
      }

      // ── Particles ────────────────────────────────────────────────────
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -20) p.x = cw + 20;
        if (p.x > cw + 20) p.x = -20;
        if (p.y < -20) p.y = ch + 20;
        if (p.y > ch + 20) p.y = -20;
        p.phase += 0.018;

        if (p.accent) {
          const pulse = 0.6 + 0.4 * Math.sin(p.phase);
          // Outer glow
          const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 12 * pulse);
          grd.addColorStop(0, rgba(p.accent, 0.35 * pulse));
          grd.addColorStop(1, "transparent");
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 12 * pulse, 0, Math.PI * 2);
          ctx.fillStyle = grd;
          ctx.fill();
          // Core dot
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * pulse, 0, Math.PI * 2);
          ctx.fillStyle = rgba(p.accent, 0.9);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(176,190,197,0.28)";
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(draw);
    }

    const ro = new ResizeObserver(() => { resize(); initParticles(); });
    ro.observe(canvas);
    resize();
    initParticles();
    draw();

    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    />
  );
}

// ─── Dashboard visual ────────────────────────────────────────────────────────
const clientNames = [
  "Central Bank of Nigeria", "Access Bank", "NYSC", "Sigma Pensions",
  "Dragnet Solutions", "PredictGalore", "Reference Me", "Kerildbert Holdings",
  "Lifeline Australia", "Agric Research Council", "Gr8jobs Nigeria", "Licensa",
];

function HeroVisual() {
  return (
    <div style={{ position: "relative", width: "100%", height: "520px" }}>
      {/* Outer glow */}
      <div style={{
        position: "absolute", inset: -30,
        background: "radial-gradient(ellipse at center, rgba(244,107,0,0.12) 0%, transparent 70%)",
        filter: "blur(30px)", pointerEvents: "none", zIndex: 0,
      }} />

      {/* Main dashboard card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
        style={{
          position: "absolute",
          top: 0, left: "5%", right: 0,
          background: "rgba(13, 21, 21, 0.92)",
          border: "1px solid rgba(244, 107, 0, 0.18)",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 40px rgba(244,107,0,0.06)",
          backdropFilter: "blur(20px)",
          zIndex: 1,
        }}
      >
        {/* Window bar */}
        <div style={{
          background: "#0A1414", padding: "0.875rem 1.25rem",
          display: "flex", alignItems: "center", gap: "0.5rem",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#F87171" }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#F59E0B" }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#6DC54A" }} />
          <div style={{
            marginLeft: "1rem", flex: 1, background: "rgba(255,255,255,0.04)",
            borderRadius: "6px", padding: "0.3rem 0.875rem",
            fontSize: "0.72rem", color: "#546E7A",
            display: "flex", alignItems: "center", gap: "0.5rem",
          }}>
            <span style={{ color: "#6DC54A", fontSize: "0.6rem" }}>●</span>
            licensa-bo.fasdavtek.com
          </div>
        </div>

        <div style={{ display: "flex", height: "420px" }}>
          {/* Sidebar */}
          <div style={{
            width: "56px", background: "#0A1414",
            borderRight: "1px solid rgba(255,255,255,0.06)",
            display: "flex", flexDirection: "column",
            alignItems: "center", padding: "1.25rem 0", gap: "1.25rem",
          }}>
            {["⬟","☰","📋","👤","💳","⚙️"].map((icon, i) => (
              <div key={i} style={{
                width: "32px", height: "32px", borderRadius: "8px",
                background: i === 0 ? "rgba(244,107,0,0.2)" : "transparent",
                border: i === 0 ? "1px solid rgba(244,107,0,0.3)" : "none",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "0.75rem", color: i === 0 ? "#F46B00" : "#546E7A",
              }}>{icon}</div>
            ))}
          </div>

          {/* Content */}
          <div style={{ flex: 1, padding: "1.25rem", overflow: "hidden" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
              <div>
                <div style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: "0.9rem", color: "#FFFFFF" }}>Licensa Dashboard</div>
                <div style={{ color: "#546E7A", fontSize: "0.7rem" }}>Super Admin</div>
              </div>
              <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <div style={{
                  padding: "0.25rem 0.75rem", borderRadius: "999px",
                  background: "rgba(109,197,74,0.12)", border: "1px solid rgba(109,197,74,0.25)",
                  color: "#6DC54A", fontSize: "0.7rem", fontWeight: 600,
                }}>Live</div>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: "linear-gradient(135deg,#F46B00,#6DC54A)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "0.65rem", fontWeight: 700, color: "#FFFFFF",
                }}>SA</div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "0.625rem", marginBottom: "1rem" }}>
              {[
                { label: "Applications", value: "2,847", delta: "+12%", color: "#F46B00" },
                { label: "Approved",     value: "2,341", delta: "+8%",  color: "#6DC54A" },
                { label: "Revenue",      value: "₦14.2M",delta: "+23%", color: "#6DC54A" },
                { label: "Pending",      value: "506",   delta: "-4%",  color: "#F59E0B" },
              ].map(s => (
                <div key={s.label} style={{
                  background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "10px", padding: "0.75rem",
                }}>
                  <div style={{ color: "#546E7A", fontSize: "0.65rem", marginBottom: "0.375rem" }}>{s.label}</div>
                  <div style={{ color: s.color, fontSize: "1rem", fontWeight: 700, fontFamily: "'Sora',sans-serif" }}>{s.value}</div>
                  <div style={{ color: s.delta.startsWith("+") ? "#6DC54A" : "#F87171", fontSize: "0.6rem", marginTop: "0.25rem" }}>{s.delta} this month</div>
                </div>
              ))}
            </div>

            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "10px", overflow: "hidden" }}>
              <div style={{ padding: "0.75rem 1rem", borderBottom: "1px solid rgba(255,255,255,0.06)", fontSize: "0.72rem", fontWeight: 600, color: "#8BA5A5" }}>
                Recent Applications
              </div>
              {[
                { name: "Adeyemi Okonkwo",   type: "Driver's License",   status: "Approved",      statusColor: "#6DC54A" },
                { name: "Fatima Al-Hassan",   type: "CAC Registration",   status: "Under Review",  statusColor: "#F59E0B" },
                { name: "Chukwuemeka Obi",    type: "Food Safety Cert",   status: "Pending Docs",  statusColor: "#F87171" },
                { name: "Blessing Adewale",   type: "Professional Cert",  status: "Approved",      statusColor: "#6DC54A" },
              ].map((row, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "0.625rem 1rem",
                  borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.04)" : "none",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                    <div style={{
                      width: 24, height: 24, borderRadius: "50%",
                      background: `rgba(244,107,0,${0.1 + i * 0.05})`,
                      border: "1px solid rgba(244,107,0,0.2)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "0.6rem", fontWeight: 700, color: "#F46B00",
                    }}>{row.name.split(" ").map(n => n[0]).join("")}</div>
                    <div>
                      <div style={{ color: "#FFFFFF", fontSize: "0.72rem", fontWeight: 500 }}>{row.name}</div>
                      <div style={{ color: "#546E7A", fontSize: "0.62rem" }}>{row.type}</div>
                    </div>
                  </div>
                  <span style={{
                    padding: "0.2rem 0.6rem", borderRadius: "999px", fontSize: "0.62rem", fontWeight: 600,
                    background: `${row.statusColor}18`, color: row.statusColor, border: `1px solid ${row.statusColor}30`,
                  }}>{row.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating badge */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        style={{
          position: "absolute", bottom: "20px", left: "0%", zIndex: 2,
          background: "rgba(5,10,10,0.96)", border: "1px solid rgba(109,197,74,0.25)",
          borderRadius: "14px", padding: "0.875rem 1.25rem",
          backdropFilter: "blur(20px)", boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
          display: "flex", alignItems: "center", gap: "0.75rem",
        }}
      >
        <div style={{
          width: 36, height: 36, borderRadius: "10px",
          background: "rgba(109,197,74,0.12)", border: "1px solid rgba(109,197,74,0.25)",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem",
        }}>✅</div>
        <div>
          <div style={{ color: "#FFFFFF", fontSize: "0.8rem", fontWeight: 600 }}>License Issued</div>
          <div style={{ color: "#6DC54A", fontSize: "0.72rem" }}>DL-2025-504571 approved</div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────
export default function Hero() {
  return (
    <section style={{
      position: "relative", minHeight: "100vh",
      display: "flex", alignItems: "center",
      overflow: "hidden", paddingTop: "5rem",
    }}>
      {/* ── Background layers ── */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }}>

        {/* Layer 1: Aurora blob — single orange accent */}
        <div className="hero-blob hero-blob-a" />

        {/* Layer 2: Fine dot grid (local, masked to centre) */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(rgba(255,255,255,0.055) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 100%)",
        }} />

        {/* Layer 3: Canvas particle network */}
        <HeroCanvas />

        {/* Layer 4: Vignette — keeps edges dark so content pops */}
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 90% 80% at 50% 50%, transparent 55%, rgba(5,10,10,0.55) 100%)",
        }} />
      </div>

      {/* ── Content ── */}
      <div style={{
        position: "relative", zIndex: 1,
        maxWidth: "1200px", margin: "0 auto",
        padding: "4rem 1.5rem 4rem 0",
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: "3rem", alignItems: "center", width: "100%",
      }} className="hero-grid">

        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }} style={{ marginBottom: "1.5rem" }}
          >
            <span style={{
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
              padding: "0.375rem 1rem", borderRadius: "999px",
              background: "rgba(244,107,0,0.10)", border: "1px solid rgba(244,107,0,0.22)",
              color: "#F46B00", fontSize: "0.8125rem", fontWeight: 600,
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#F46B00", display: "inline-block" }} />
              AI-Powered Enterprise Software
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: "'Sora', system-ui, sans-serif", fontWeight: 800,
              fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)", lineHeight: 1.1,
              letterSpacing: "-0.03em", color: "#FFFFFF", marginBottom: "1.25rem",
            }}
          >
            We Build Software<br />
            That Institutions{" "}
            <span style={{
              background: "linear-gradient(135deg, #F46B00, #6DC54A)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>Depend On.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ color: "#8BA5A5", fontSize: "1.0625rem", lineHeight: 1.75, maxWidth: "480px", marginBottom: "2.25rem" }}
          >
            From AI-powered licensing platforms to intelligent recruitment systems,
            we design, build, and ship enterprise software that works at scale.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            style={{ display: "flex", gap: "0.875rem", flexWrap: "wrap" }}
          >
            <a href="/#contact" style={{
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
              background: "#F46B00", color: "#FFFFFF", fontWeight: 600, fontSize: "0.9375rem",
              padding: "0.875rem 1.75rem", borderRadius: "999px", textDecoration: "none", transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "#FF7A1A"; e.currentTarget.style.boxShadow = "0 0 30px rgba(244,107,0,0.4)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#F46B00"; e.currentTarget.style.boxShadow = "none"; }}
            >Start a Project</a>
            <a href="/#work" style={{
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
              background: "transparent", color: "#B0BEC5", fontWeight: 500, fontSize: "0.9375rem",
              padding: "0.875rem 1.75rem", borderRadius: "999px", textDecoration: "none",
              border: "1px solid rgba(255,255,255,0.12)", transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#F46B00"; e.currentTarget.style.color = "#F46B00"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "#B0BEC5"; }}
            >View Our Work</a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            style={{ marginTop: "3rem" }}
          >
            <p style={{ color: "#546E7A", fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Trusted by
            </p>
            <div style={{ overflow: "hidden", position: "relative" }}>
              <div className="marquee-track" style={{ display: "flex", gap: "2rem", width: "max-content" }}>
                {[...clientNames, ...clientNames].map((name, i) => (
                  <span key={i} style={{ color: "#546E7A", fontSize: "0.875rem", whiteSpace: "nowrap", fontWeight: 500 }}>
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: Dashboard */}
        <motion.div
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-visual"
        >
          <HeroVisual />
        </motion.div>
      </div>

      <style>{`
        /* Drifting aurora blobs */
        .hero-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          will-change: transform;
        }
        .hero-blob-a {
          width: 640px; height: 640px;
          top: -10%; left: -8%;
          background: radial-gradient(circle, rgba(244,107,0,0.13) 0%, transparent 70%);
          animation: blobDriftA 18s ease-in-out infinite alternate;
        }
        @keyframes blobDriftA {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(80px, 60px) scale(1.12); }
        }

        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; padding-left: 1.5rem !important; }
          .hero-visual { display: none; }
          .hero-blob-a { width: 400px; height: 400px; }
        }
      `}</style>
    </section>
  );
}
