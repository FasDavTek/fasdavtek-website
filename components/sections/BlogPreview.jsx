"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Cpu, Building2, Code2, ArrowRight, BookOpen } from "lucide-react";
import { allPosts } from "@/lib/posts";

// Map category → icon + gradient
const categoryMeta = {
  "Government Tech":     { Icon: Building2, grad: "linear-gradient(135deg, #F46B00 0%, #D45E00 100%)" },
  "AI & Engineering":    { Icon: Cpu,       grad: "linear-gradient(135deg, #6DC54A 0%, #3D9E20 100%)" },
  "Engineering Deep Dive":{ Icon: Code2,    grad: "linear-gradient(135deg, #2D7DD2 0%, #1A5BA8 100%)" },
};
const defaultMeta = { Icon: BookOpen, grad: "linear-gradient(135deg, #546E7A 0%, #37474F 100%)" };

export default function BlogPreview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const preview = allPosts.slice(0, 3);

  return (
    <section className="section" style={{ position: "relative" }}>
      <div className="pattern-dots pattern-fade" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem", flexWrap: "wrap", gap: "1rem" }}
        >
          <div>
            <span style={{
              display: "inline-block", padding: "0.375rem 0.875rem", borderRadius: "999px",
              fontSize: "0.8125rem", fontWeight: 500,
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.09)",
              color: "#B0BEC5", marginBottom: "1.25rem",
            }}>Insights</span>
            <h2 style={{
              fontFamily: "'Sora', system-ui, sans-serif", fontWeight: 800,
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: "#FFFFFF", letterSpacing: "-0.02em",
            }}>
              From the{" "}
              <span style={{
                background: "linear-gradient(135deg, #F46B00, #6DC54A)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>FasDavTek blog.</span>
            </h2>
          </div>
          <Link href="/blog" style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            color: "#F46B00", textDecoration: "none", fontWeight: 600, fontSize: "0.9375rem",
            padding: "0.625rem 1.25rem",
            border: "1px solid rgba(244,107,0,0.25)", borderRadius: "999px",
            transition: "background 0.2s",
          }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(244,107,0,0.08)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          >
            View all posts <ArrowRight size={15} />
          </Link>
        </motion.div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem" }} className="blog-grid">
          {preview.map((post, i) => {
            const meta = categoryMeta[post.category] || defaultMeta;
            const { Icon, grad } = meta;
            return (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.1 }}
              >
                <Link href={`/blog/${post.slug}`} style={{ textDecoration: "none", display: "block", height: "100%" }}>
                  <article
                    style={{
                      background: "rgba(255,255,255,0.028)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      borderRadius: "18px",
                      overflow: "hidden",
                      height: "100%",
                      display: "flex", flexDirection: "column",
                      transition: "border-color 0.25s, transform 0.25s, box-shadow 0.25s",
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = "rgba(244,107,0,0.3)";
                      e.currentTarget.style.transform = "translateY(-5px)";
                      e.currentTarget.style.boxShadow = "0 20px 50px -10px rgba(0,0,0,0.5)";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    {/* Visual header */}
                    <div style={{
                      height: "190px",
                      position: "relative",
                      overflow: "hidden",
                      flexShrink: 0,
                    }}>
                      {post.image ? (
                        <>
                          <img
                            src={post.image}
                            alt={post.title}
                            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "left center", display: "block" }}
                          />
                          {/* Category pill overlay */}
                          <div style={{
                            position: "absolute", bottom: "0.75rem", left: "0.875rem",
                            padding: "0.2rem 0.75rem", borderRadius: "999px",
                            fontSize: "0.72rem", fontWeight: 600,
                            background: "rgba(5,10,10,0.75)", backdropFilter: "blur(8px)",
                            color: post.categoryColor || "#F46B00",
                            border: `1px solid ${post.categoryColor || "#F46B00"}40`,
                          }}>{post.category}</div>
                        </>
                      ) : (
                        <div style={{
                          height: "100%", background: grad,
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                          <div style={{
                            position: "absolute", inset: 0,
                            backgroundImage: "linear-gradient(rgba(0,0,0,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.15) 1px, transparent 1px)",
                            backgroundSize: "20px 20px",
                          }} />
                          <Icon size={80} strokeWidth={1} style={{ color: "rgba(255,255,255,0.15)", position: "absolute", bottom: -10, right: -5 }} />
                          <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
                            <div style={{
                              width: "48px", height: "48px", borderRadius: "14px",
                              background: "rgba(255,255,255,0.18)", backdropFilter: "blur(12px)",
                              border: "1px solid rgba(255,255,255,0.25)",
                              display: "flex", alignItems: "center", justifyContent: "center",
                              margin: "0 auto 0.5rem",
                            }}>
                              <Icon size={22} strokeWidth={1.8} style={{ color: "#FFFFFF" }} />
                            </div>
                            <span style={{
                              padding: "0.2rem 0.75rem", borderRadius: "999px",
                              fontSize: "0.72rem", fontWeight: 600,
                              background: "rgba(0,0,0,0.35)", backdropFilter: "blur(8px)",
                              color: "#FFFFFF", border: "1px solid rgba(255,255,255,0.2)",
                            }}>{post.category}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Text body */}
                    <div style={{ padding: "1.5rem", flex: 1, display: "flex", flexDirection: "column" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.875rem" }}>
                        <span style={{ color: "#546E7A", fontSize: "0.8rem" }}>{post.dateDisplay}</span>
                        <span style={{ color: "#546E7A", fontSize: "0.8rem" }}>{post.readTime}</span>
                      </div>

                      <h3 style={{
                        fontFamily: "'Sora', sans-serif", fontWeight: 700,
                        fontSize: "1rem", color: "#FFFFFF", lineHeight: 1.4,
                        marginBottom: "0.75rem",
                      }}>{post.title}</h3>

                      <p style={{
                        color: "#6B8A90", fontSize: "0.875rem", lineHeight: 1.65,
                        flex: 1,
                        display: "-webkit-box", WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical", overflow: "hidden",
                      }}>{post.excerpt}</p>

                      <div style={{
                        marginTop: "1.25rem",
                        paddingTop: "1rem",
                        borderTop: "1px solid rgba(255,255,255,0.06)",
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                      }}>
                        <span style={{ color: "#546E7A", fontSize: "0.8rem" }}>FasDavTek</span>
                        <span style={{
                          display: "inline-flex", alignItems: "center", gap: "0.375rem",
                          color: "#F46B00", fontSize: "0.8375rem", fontWeight: 600,
                        }}>Read <ArrowRight size={13} /></span>
                      </div>
                    </div>
                  </article>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .blog-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 580px) { .blog-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
