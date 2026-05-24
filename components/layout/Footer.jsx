"use client";
import Image from "next/image";
import Link from "next/link";

const footerLinks = {
  Services: [
    { label: "Enterprise Software Development", href: "/#services" },
    { label: "Web and Mobile App Development", href: "/#services" },
    { label: "IT Consulting", href: "/#services" },
    { label: "IT Infrastructure and Security", href: "/#services" },
    { label: "AI Agents and Voice/Chatbot", href: "/#services" },
    { label: "Fintech and Blockchain", href: "/#services" },
  ],
  Company: [
    { label: "About Us", href: "/#about" },
    { label: "Our Work", href: "/#work" },
    { label: "Blog", href: "/blog" },
  ],
  Contact: [
    { label: "info@fasdavtek.com", href: "mailto:info@fasdavtek.com" },
    { label: "+234 907 012 7163", href: "tel:+2349070127163" },
    { label: "+234 806 236 0481", href: "tel:+2348062360481" },
    { label: "4, Winnipeg Close off Panama, Maitama, Abuja FCT, Nigeria", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer style={{
      background: "#050A0A",
      borderTop: "1px solid rgba(255,255,255,0.06)",
      padding: "5rem 0 2rem",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}>
        {/* Top grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1.75fr 1.5fr 1fr 1.75fr",
          gap: "3rem",
          marginBottom: "4rem",
        }} className="footer-grid">

          {/* Brand */}
          <div>
            <Link href="/">
              <Image
                src="/images/logo.png"
                alt="FasDavTek"
                width={150}
                height={45}
                style={{ objectFit: "contain", height: "38px", width: "auto", marginBottom: "1.25rem" }}
              />
            </Link>
            <p style={{
              color: "#546E7A",
              fontSize: "0.9rem",
              lineHeight: 1.75,
              maxWidth: "280px",
              marginBottom: "1.75rem",
            }}>
              FasDavTek is a leading Information Technology solution provider. We focus on consultative and business requirements, delivering enterprise-grade software for organisations that cannot afford failure.
            </p>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              {[
                { label: "Instagram", href: "https://instagram.com/fasdavtek", icon: (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                )},
                { label: "Twitter", href: "https://twitter.com/fasdavtek", icon: (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                )},
                { label: "LinkedIn", href: "https://linkedin.com/company/fasdavtek", icon: (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>
                  </svg>
                )},
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  aria-label={s.label}
                  style={{
                    width: "36px", height: "36px",
                    borderRadius: "8px",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#8BA5A5",
                    textDecoration: "none",
                    transition: "border-color 0.2s, color 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(244,107,0,0.4)"; e.currentTarget.style.color = "#F46B00"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "#8BA5A5"; }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 style={{
                color: "#FFFFFF",
                fontWeight: 600,
                fontSize: "0.8125rem",
                marginBottom: "1.25rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}>{heading}</h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}
                      style={{
                        color: "#546E7A",
                        textDecoration: "none",
                        fontSize: "0.875rem",
                        lineHeight: 1.5,
                        display: "block",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#F46B00")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#546E7A")}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          paddingTop: "2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}>
          <p style={{ color: "#546E7A", fontSize: "0.8125rem" }}>
            © {new Date().getFullYear()} FasDavTek Limited. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {[
              { label: "Privacy Policy", href: "#" },
              { label: "Terms of Service", href: "#" },
            ].map((l) => (
              <a key={l.label} href={l.href}
                style={{ color: "#546E7A", textDecoration: "none", fontSize: "0.8125rem", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#B0BEC5")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#546E7A")}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 2.5rem !important; } }
        @media (max-width: 580px) { .footer-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  );
}
