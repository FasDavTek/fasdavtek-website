"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const studies = [
  {
    id: "licensa",
    tag: "Government Tech",
    tagColor: "#F46B00",
    headline: "Digitising Nigeria's Licensing System",
    description:
      "Nigerian citizens can now apply for government and professional licenses entirely from their phone. No queues. No paper forms. No branch visits. We built the full ecosystem connecting a citizen mobile app, super admin portal, organisation admin portal, and officer review portal to one central system.",
    bullets: [
      "4 connected platforms shipped and running in production",
      "6 license types including Driver's License, CAC, NAFDAC and Marriage Certificate",
      "5 payment methods including Paystack card, bank transfer, USSD and virtual bank accounts",
      "Automated 5-stage application lifecycle with document re-upload flow",
    ],
    stack: [".NET 9", "PostgreSQL", "AWS", "Paystack", "Redis", "Docker", "GitLab CI/CD"],
    link: null,
    accentColor: "#F46B00",
    secondaryColor: "#6DC54A",
  },
  {
    id: "nysc",
    tag: "Talent and Recruitment",
    tagColor: "#6DC54A",
    headline: "A National Talent Marketplace for Nigeria's Graduates",
    description:
      "Nigeria produces over 300,000 NYSC graduates every year. We built the platform that connects them to employers and gives them a new way to stand out. NYSCJobs.ng is a job marketplace with a full CV repository and employer portal. PlayCV.ng lets candidates record and share video CVs.",
    bullets: [
      "Dual-platform ecosystem combining NYSCJobs.ng and PlayCV.ng",
      "Separate candidate and employer portals with distinct authentication flows",
      "Video CV hosting with playback and shareable links",
      "Nationwide job listings filterable by specialisation and state",
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "AWS", "React Native"],
    link: "https://nyscjobs.ng",
    accentColor: "#6DC54A",
    secondaryColor: "#F46B00",
  },
];

function LicensaMockup() {
  return (
    <div style={{
      background: "#080F0F",
      borderRadius: "18px",
      border: "1px solid rgba(244,107,0,0.2)",
      overflow: "hidden",
      boxShadow: "0 0 60px rgba(244,107,0,0.08), 0 30px 80px rgba(0,0,0,0.5)",
    }}>
      {/* Browser chrome */}
      <div style={{
        background: "#0A1414",
        padding: "0.875rem 1.25rem",
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#F87171" }} />
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#F59E0B" }} />
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#6DC54A" }} />
        <div style={{
          marginLeft: "1rem", flex: 1,
          background: "rgba(255,255,255,0.04)",
          borderRadius: "6px",
          padding: "0.3rem 0.875rem",
          fontSize: "0.72rem",
          color: "#546E7A",
          display: "flex", alignItems: "center", gap: "0.5rem",
        }}>
          <span style={{ color: "#6DC54A", fontSize: "0.55rem" }}>●</span>
          licensa-bo.fasdavtek.com
        </div>
      </div>

      <div style={{ display: "flex" }}>
        {/* Sidebar nav */}
        <div style={{
          width: "52px",
          background: "#070E0E",
          borderRight: "1px solid rgba(255,255,255,0.05)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "1rem 0",
          gap: "0.875rem",
        }}>
          {[
            { icon: "⬟", active: true },
            { icon: "📋", active: false },
            { icon: "👤", active: false },
            { icon: "💳", active: false },
            { icon: "⚙️", active: false },
          ].map((item, i) => (
            <div key={i} style={{
              width: "32px", height: "32px",
              borderRadius: "8px",
              background: item.active ? "rgba(244,107,0,0.18)" : "transparent",
              border: item.active ? "1px solid rgba(244,107,0,0.3)" : "none",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "0.7rem",
              color: item.active ? "#F46B00" : "#546E7A",
            }}>{item.icon}</div>
          ))}
        </div>

        {/* Main content */}
        <div style={{ flex: 1, padding: "1.25rem", background: "#080F0F" }}>
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
            <div>
              <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: "0.9rem", color: "#FFFFFF" }}>Licensa Admin</div>
              <div style={{ color: "#546E7A", fontSize: "0.68rem" }}>Super Admin Portal</div>
            </div>
            <div style={{
              padding: "0.3rem 0.875rem", borderRadius: "999px",
              background: "rgba(109,197,74,0.12)", border: "1px solid rgba(109,197,74,0.25)",
              color: "#6DC54A", fontSize: "0.68rem", fontWeight: 600,
            }}>System Live</div>
          </div>

          {/* KPI row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.625rem", marginBottom: "1rem" }}>
            {[
              { l: "Applications", v: "2,847", c: "#F46B00" },
              { l: "Approved", v: "2,341", c: "#6DC54A" },
              { l: "Revenue", v: "₦14.2M", c: "#6DC54A" },
            ].map((s) => (
              <div key={s.l} style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "10px",
                padding: "0.75rem",
              }}>
                <div style={{ color: "#546E7A", fontSize: "0.62rem", marginBottom: "0.375rem" }}>{s.l}</div>
                <div style={{ color: s.c, fontSize: "1rem", fontWeight: 700, fontFamily: "'Sora', sans-serif" }}>{s.v}</div>
              </div>
            ))}
          </div>

          {/* Applications list */}
          <div style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "10px",
            overflow: "hidden",
          }}>
            <div style={{
              padding: "0.75rem 1rem",
              borderBottom: "1px solid rgba(255,255,255,0.05)",
              fontSize: "0.7rem", fontWeight: 600, color: "#8BA5A5",
            }}>Recent Applications</div>
            {[
              { name: "Adeyemi Okonkwo", type: "Driver's License", status: "Approved", c: "#6DC54A" },
              { name: "Fatima Al-Hassan", type: "CAC Registration", status: "In Review", c: "#F59E0B" },
              { name: "Chukwuemeka Obi", type: "Food Safety", status: "Action Required", c: "#F87171" },
            ].map((r, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "0.625rem 1rem",
                borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.04)" : "none",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: "50%",
                    background: "rgba(244,107,0,0.12)",
                    border: "1px solid rgba(244,107,0,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "0.58rem", fontWeight: 700, color: "#F46B00",
                  }}>{r.name.split(" ").map(n => n[0]).join("")}</div>
                  <div>
                    <div style={{ color: "#FFFFFF", fontSize: "0.7rem", fontWeight: 500 }}>{r.name}</div>
                    <div style={{ color: "#546E7A", fontSize: "0.6rem" }}>{r.type}</div>
                  </div>
                </div>
                <span style={{
                  padding: "0.2rem 0.6rem", borderRadius: "999px",
                  fontSize: "0.6rem", fontWeight: 600,
                  background: `${r.c}18`, color: r.c, border: `1px solid ${r.c}30`,
                }}>{r.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function NYSCMockup() {
  return (
    <div style={{
      background: "#080F0A",
      borderRadius: "18px",
      border: "1px solid rgba(109,197,74,0.2)",
      overflow: "hidden",
      boxShadow: "0 0 60px rgba(109,197,74,0.07), 0 30px 80px rgba(0,0,0,0.5)",
    }}>
      <div style={{
        background: "#0A140D",
        padding: "0.875rem 1.25rem",
        display: "flex", alignItems: "center", gap: "0.5rem",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#F87171" }} />
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#F59E0B" }} />
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#6DC54A" }} />
        <div style={{
          marginLeft: "1rem", flex: 1,
          background: "rgba(255,255,255,0.04)",
          borderRadius: "6px",
          padding: "0.3rem 0.875rem",
          fontSize: "0.72rem", color: "#546E7A",
          display: "flex", alignItems: "center", gap: "0.5rem",
        }}>
          <span style={{ color: "#6DC54A", fontSize: "0.55rem" }}>●</span>
          nyscjobs.ng
        </div>
      </div>

      <div style={{ padding: "1.5rem", background: "#080F0A" }}>
        {/* Search bar */}
        <div style={{
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(109,197,74,0.2)",
          borderRadius: "10px",
          padding: "0.75rem 1rem",
          display: "flex", alignItems: "center", gap: "0.75rem",
          marginBottom: "1.25rem",
        }}>
          <span style={{ color: "#546E7A", fontSize: "0.875rem" }}>🔍</span>
          <span style={{ color: "#546E7A", fontSize: "0.8rem" }}>Search jobs by specialisation or state...</span>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginBottom: "1.25rem" }}>
          {[
            { l: "Corps Members", v: "12,400+", c: "#6DC54A" },
            { l: "Job Listings", v: "864", c: "#6DC54A" },
            { l: "Video CVs", v: "3,200+", c: "#F46B00" },
            { l: "Employers", v: "140+", c: "#F46B00" },
          ].map((s) => (
            <div key={s.l} style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "10px",
              padding: "0.875rem",
            }}>
              <div style={{ color: "#546E7A", fontSize: "0.65rem", marginBottom: "0.375rem" }}>{s.l}</div>
              <div style={{ color: s.c, fontSize: "1.1rem", fontWeight: 700, fontFamily: "'Sora', sans-serif" }}>{s.v}</div>
            </div>
          ))}
        </div>

        {/* Job cards */}
        {[
          { title: "Software Engineer", co: "Sterling Bank", loc: "Lagos", type: "Full-time" },
          { title: "Graduate Analyst", co: "KPMG Nigeria", loc: "Abuja", type: "Graduate" },
          { title: "Product Associate", co: "Flutterwave", loc: "Remote", type: "Full-time" },
        ].map((job, i) => (
          <div key={i} style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "10px",
            padding: "0.75rem 1rem",
            marginBottom: "0.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}>
            <div>
              <div style={{ color: "#FFFFFF", fontSize: "0.78rem", fontWeight: 600 }}>{job.title}</div>
              <div style={{ color: "#546E7A", fontSize: "0.68rem", marginTop: "0.2rem" }}>{job.co} · {job.loc}</div>
            </div>
            <span style={{
              padding: "0.2rem 0.625rem", borderRadius: "999px",
              fontSize: "0.62rem", fontWeight: 600,
              background: "rgba(109,197,74,0.12)",
              border: "1px solid rgba(109,197,74,0.25)",
              color: "#6DC54A",
            }}>{job.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CaseStudies() {
  return (
    <section id="work" className="section" style={{ position: "relative" }}>
      <div className="pattern-diagonal pattern-fade" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }} />
      <div style={{
        position: "absolute", top: "30%", left: 0,
        width: "400px", height: "600px",
        background: "radial-gradient(ellipse, rgba(244,107,0,0.05) 0%, transparent 70%)",
        filter: "blur(60px)", pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: "5rem" }}
        >
          <span style={{
            display: "inline-block",
            padding: "0.375rem 0.875rem",
            borderRadius: "999px",
            fontSize: "0.8125rem",
            fontWeight: 500,
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#B0BEC5",
            marginBottom: "1.25rem",
          }}>Our Work</span>

          <h2 style={{
            fontFamily: "'Sora', system-ui, sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 4vw, 3rem)",
            color: "#FFFFFF",
            lineHeight: 1.15,
            letterSpacing: "-0.025em",
          }}>
            Built for real institutions.{" "}
            <span style={{
              background: "linear-gradient(135deg, #F46B00, #6DC54A)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Running in production.
            </span>
          </h2>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: "7rem" }}>
          {studies.map((study, i) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "4rem",
                alignItems: "center",
              }}
              className="case-study-row"
            >
              {/* Text */}
              <div style={{ order: i % 2 === 0 ? 1 : 2 }} className="case-text">
                <span style={{
                  padding: "0.375rem 0.875rem",
                  borderRadius: "999px",
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  marginBottom: "1.5rem",
                  display: "inline-block",
                  background: `${study.tagColor}18`,
                  border: `1px solid ${study.tagColor}30`,
                  color: study.tagColor,
                }}>{study.tag}</span>

                <h3 style={{
                  fontFamily: "'Sora', system-ui, sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(1.5rem, 3vw, 2.125rem)",
                  color: "#FFFFFF",
                  lineHeight: 1.2,
                  marginBottom: "1.25rem",
                  letterSpacing: "-0.02em",
                }}>{study.headline}</h3>

                <p style={{ color: "#8BA5A5", lineHeight: 1.75, marginBottom: "1.75rem", fontSize: "0.9375rem" }}>
                  {study.description}
                </p>

                <ul style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2rem" }}>
                  {study.bullets.map((b) => (
                    <li key={b} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", fontSize: "0.9375rem", color: "#B0BEC5" }}>
                      <span style={{ color: study.accentColor, marginTop: "0.15rem", flexShrink: 0, fontSize: "0.75rem" }}>✦</span>
                      {b}
                    </li>
                  ))}
                </ul>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2rem" }}>
                  {study.stack.map((tech) => (
                    <span key={tech} style={{
                      padding: "0.3rem 0.875rem",
                      borderRadius: "999px",
                      fontSize: "0.78rem",
                      fontFamily: "'JetBrains Mono', monospace",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "#8BA5A5",
                    }}>{tech}</span>
                  ))}
                </div>

                {study.link && (
                  <a href={study.link} target="_blank" rel="noopener noreferrer" style={{
                    display: "inline-flex", alignItems: "center", gap: "0.625rem",
                    background: "transparent",
                    color: "#B0BEC5",
                    fontWeight: 500, fontSize: "0.9375rem",
                    padding: "0.75rem 1.5rem",
                    borderRadius: "999px",
                    textDecoration: "none",
                    border: "1px solid rgba(255,255,255,0.12)",
                    transition: "all 0.2s",
                  }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = study.accentColor; e.currentTarget.style.color = study.accentColor; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "#B0BEC5"; }}
                  >
                    View Live Project
                  </a>
                )}
              </div>

              {/* Visual */}
              <div style={{ order: i % 2 === 0 ? 2 : 1 }} className="case-visual">
                {study.id === "licensa" ? <LicensaMockup /> : <NYSCMockup />}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .case-study-row { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
          .case-text, .case-visual { order: unset !important; }
          .case-visual { order: -1 !important; }
        }
      `}</style>
    </section>
  );
}
