"use client";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { allPosts } from "@/lib/posts";

export default function BlogIndex() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: "6rem", minHeight: "100vh" }}>
        {/* Header */}
        <section
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "4rem 1.5rem 3rem",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: "600px",
              height: "300px",
              background: "radial-gradient(ellipse, rgba(244,107,0,0.08) 0%, transparent 70%)",
              filter: "blur(40px)",
              pointerEvents: "none",
            }}
          />
          <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
            <span
              style={{
                padding: "0.375rem 0.875rem",
                borderRadius: "999px",
                fontSize: "0.8125rem",
                fontWeight: 500,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#B0BEC5",
                display: "inline-block",
                marginBottom: "1.25rem",
              }}
            >
              Insights
            </span>
            <h1
              style={{
                fontFamily: "'Sora', system-ui, sans-serif",
                fontWeight: 800,
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                color: "#FFFFFF",
                letterSpacing: "-0.03em",
                marginBottom: "1rem",
              }}
            >
              The FasDavTek Blog
            </h1>
            <p style={{ color: "#8BA5A5", fontSize: "1.0625rem", maxWidth: "500px", margin: "0 auto" }}>
              Perspectives on enterprise software, AI integration, and building
              technology that works in the real world.
            </p>
          </div>
        </section>

        {/* Posts */}
        <section
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 1.5rem 6rem",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {allPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                style={{ textDecoration: "none" }}
              >
                <article
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    borderRadius: "16px",
                    padding: "2rem",
                    height: "100%",
                    transition: "border-color 0.2s, transform 0.2s, box-shadow 0.2s",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(244,107,0,0.3)";
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
                    <span
                      style={{
                        padding: "0.25rem 0.875rem",
                        borderRadius: "999px",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        background: `${post.categoryColor}20`,
                        border: `1px solid ${post.categoryColor}40`,
                        color: post.categoryColor,
                      }}
                    >
                      {post.category}
                    </span>
                    <span style={{ color: "#546E7A", fontSize: "0.8rem" }}>{post.readTime}</span>
                  </div>

                  <h2
                    style={{
                      fontFamily: "'Sora', sans-serif",
                      fontWeight: 700,
                      fontSize: "1.125rem",
                      color: "#FFFFFF",
                      lineHeight: 1.35,
                      marginBottom: "1rem",
                      flex: 1,
                    }}
                  >
                    {post.title}
                  </h2>

                  <p
                    style={{
                      color: "#8BA5A5",
                      fontSize: "0.9rem",
                      lineHeight: 1.65,
                      marginBottom: "1.5rem",
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {post.excerpt}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderTop: "1px solid rgba(255,255,255,0.06)",
                      paddingTop: "1rem",
                    }}
                  >
                    <span style={{ color: "#546E7A", fontSize: "0.8rem" }}>{post.dateDisplay}</span>
                    <span style={{ color: "#F46B00", fontSize: "0.875rem", fontWeight: 500 }}>
                      Read article →
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
