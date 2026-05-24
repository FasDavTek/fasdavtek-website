import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getPostBySlug, getAllSlugs } from "@/lib/posts";

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | FasDavTek Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const lines = post.content.trim().split("\n");

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: "5rem", minHeight: "100vh" }}>
        {/* Hero */}
        <section style={{ position: "relative", padding: "5rem 1.5rem 4rem", overflow: "hidden" }}>
          <div style={{
            position: "absolute", top: 0, left: "50%",
            transform: "translateX(-50%)",
            width: "700px", height: "400px",
            background: "radial-gradient(ellipse, rgba(244,107,0,0.06) 0%, transparent 70%)",
            filter: "blur(60px)", pointerEvents: "none",
          }} />
          <div style={{ maxWidth: "760px", margin: "0 auto", position: "relative", zIndex: 1 }}>
            <Link href="/blog" className="back-link" style={{
              color: "#546E7A",
              textDecoration: "none",
              fontSize: "0.875rem",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.375rem",
              marginBottom: "2rem",
            }}>
              Back to Blog
            </Link>

            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
              <span style={{
                padding: "0.375rem 0.875rem",
                borderRadius: "999px",
                fontSize: "0.8125rem",
                fontWeight: 600,
                background: `${post.categoryColor}20`,
                border: `1px solid ${post.categoryColor}40`,
                color: post.categoryColor,
              }}>{post.category}</span>
              <span style={{ color: "#546E7A", fontSize: "0.875rem" }}>{post.dateDisplay}</span>
              <span style={{ color: "#546E7A", fontSize: "0.875rem" }}>· {post.readTime}</span>
            </div>

            <h1 style={{
              fontFamily: "'Sora', system-ui, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.875rem, 4vw, 2.75rem)",
              color: "#FFFFFF",
              lineHeight: 1.2,
              letterSpacing: "-0.025em",
              marginBottom: "1.5rem",
            }}>{post.title}</h1>

            <p style={{
              color: "#8BA5A5",
              fontSize: "1.125rem",
              lineHeight: 1.75,
              borderLeft: "3px solid #F46B00",
              paddingLeft: "1.25rem",
            }}>{post.excerpt}</p>
          </div>
        </section>

        {/* Thumbnail image */}
        {post.image && (
          <div style={{ maxWidth: "960px", margin: "0 auto 0", padding: "0 1.5rem" }}>
            <div style={{
              borderRadius: "16px", overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.07)",
              maxHeight: "420px",
            }}>
              <img
                src={post.image}
                alt={post.title}
                style={{ width: "100%", display: "block", objectFit: "cover", objectPosition: "left center", maxHeight: "420px" }}
              />
            </div>
          </div>
        )}

        <div style={{ maxWidth: "760px", margin: "0 auto", padding: "0 1.5rem" }}>
          <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.07)", marginBottom: "3rem", marginTop: post.image ? "3rem" : "0" }} />
        </div>

        {/* Content */}
        <article style={{ maxWidth: "760px", margin: "0 auto", padding: "0 1.5rem 6rem" }}>
          <div className="prose-dark">
            <ArticleRenderer lines={lines} />
          </div>

          {/* Author */}
          <div style={{
            marginTop: "4rem",
            padding: "2rem",
            background: "rgba(255,255,255,0.028)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: "16px",
            display: "flex",
            gap: "1.5rem",
            alignItems: "center",
          }}>
            <div style={{
              width: "52px", height: "52px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #F46B00, #6DC54A)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "1.375rem",
              flexShrink: 0,
            }}>⚡</div>
            <div>
              <div style={{ fontWeight: 600, color: "#FFFFFF", marginBottom: "0.25rem" }}>{post.author}</div>
              <div style={{ color: "#546E7A", fontSize: "0.875rem" }}>
                FasDavTek. AI-powered enterprise software.{" "}
                <a href="/#contact" style={{ color: "#F46B00", textDecoration: "none" }}>Work with us</a>
              </div>
            </div>
          </div>

          <div style={{ marginTop: "2.5rem", textAlign: "center" }}>
            <Link href="/blog" style={{
              display: "inline-flex", alignItems: "center",
              background: "transparent",
              color: "#B0BEC5",
              fontWeight: 500, fontSize: "0.9375rem",
              padding: "0.875rem 2rem",
              borderRadius: "999px",
              textDecoration: "none",
              border: "1px solid rgba(255,255,255,0.12)",
              transition: "all 0.2s",
            }}>
              View all posts
            </Link>
          </div>
        </article>
      </main>

      <Footer />

      <style>{`
        .back-link:hover { color: #F46B00 !important; }
        .prose-dark h1 {
          font-family: 'Sora', system-ui, sans-serif;
          font-weight: 800;
          font-size: clamp(1.5rem, 3vw, 2rem);
          color: #FFFFFF;
          line-height: 1.2;
          letter-spacing: -0.02em;
          margin-top: 2.5rem;
          margin-bottom: 1rem;
        }
        .prose-dark h2 {
          font-family: 'Sora', system-ui, sans-serif;
          font-weight: 700;
          font-size: clamp(1.25rem, 2.5vw, 1.625rem);
          color: #FFFFFF;
          line-height: 1.3;
          margin-top: 2.5rem;
          margin-bottom: 0.875rem;
          letter-spacing: -0.015em;
        }
        .prose-dark h3 {
          font-family: 'Sora', system-ui, sans-serif;
          font-weight: 700;
          font-size: 1.125rem;
          color: #FFFFFF;
          margin-top: 2rem;
          margin-bottom: 0.75rem;
        }
        .prose-dark p {
          color: #B0BEC5;
          font-size: 1rem;
          line-height: 1.85;
          margin-bottom: 1.25rem;
        }
        .prose-dark strong { color: #FFFFFF; font-weight: 600; }
        .prose-dark em { color: #8BA5A5; font-style: italic; }
        .prose-dark ul, .prose-dark ol {
          color: #B0BEC5;
          padding-left: 1.5rem;
          margin-bottom: 1.25rem;
        }
        .prose-dark li { font-size: 1rem; line-height: 1.8; margin-bottom: 0.5rem; }
        .prose-dark code {
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 0.125rem 0.5rem;
          border-radius: 5px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.875em;
          color: #F46B00;
        }
        .prose-dark a { color: #F46B00; text-decoration: underline; text-underline-offset: 3px; }
        .prose-dark hr { border: none; border-top: 1px solid rgba(255,255,255,0.07); margin: 2.5rem 0; }
        .prose-dark blockquote {
          border-left: 3px solid #F46B00;
          padding-left: 1.25rem;
          margin: 1.5rem 0;
          color: #8BA5A5;
        }
      `}</style>
    </>
  );
}

function ArticleRenderer({ lines }) {
  const elements = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith("# ")) {
      elements.push(<h1 key={i}>{line.slice(2)}</h1>);
    } else if (line.startsWith("## ")) {
      elements.push(<h2 key={i}>{line.slice(3)}</h2>);
    } else if (line.startsWith("### ")) {
      elements.push(<h3 key={i}>{line.slice(4)}</h3>);
    } else if (line.startsWith("---")) {
      elements.push(<hr key={i} />);
    } else if (line.startsWith("- ")) {
      const items = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(<li key={i}>{renderInline(lines[i].slice(2))}</li>);
        i++;
      }
      elements.push(<ul key={`ul-${i}`}>{items}</ul>);
      continue;
    } else if (/^\d+\. /.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) {
        items.push(<li key={i}>{renderInline(lines[i].replace(/^\d+\. /, ""))}</li>);
        i++;
      }
      elements.push(<ol key={`ol-${i}`}>{items}</ol>);
      continue;
    } else if (line.startsWith("> ")) {
      elements.push(<blockquote key={i}>{renderInline(line.slice(2))}</blockquote>);
    } else if (line.trim() !== "") {
      elements.push(<p key={i}>{renderInline(line)}</p>);
    }
    i++;
  }
  return <>{elements}</>;
}

function renderInline(text) {
  const parts = [];
  const regex = /(\*\*(.+?)\*\*)|(\*(.+?)\*)|(`(.+?)`)/g;
  let last = 0;
  let match;
  let key = 0;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    if (match[1]) parts.push(<strong key={key++}>{match[2]}</strong>);
    else if (match[3]) parts.push(<em key={key++}>{match[4]}</em>);
    else if (match[5]) parts.push(<code key={key++}>{match[6]}</code>);
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
