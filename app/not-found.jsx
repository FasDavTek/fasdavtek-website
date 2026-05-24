"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#050A0A",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "2rem",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{
          position: "absolute",
          top: "30%", left: "20%",
          width: "400px", height: "400px",
          background: "radial-gradient(circle, rgba(244,107,0,0.08) 0%, transparent 70%)",
          filter: "blur(60px)",
        }} />
        <div style={{
          position: "absolute",
          bottom: "20%", right: "15%",
          width: "350px", height: "350px",
          background: "radial-gradient(circle, rgba(109,197,74,0.06) 0%, transparent 70%)",
          filter: "blur(60px)",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse at center, black 0%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 0%, transparent 75%)",
        }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
        style={{ textAlign: "center", position: "relative", zIndex: 1, maxWidth: "560px" }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: "inline-block", marginBottom: "3rem" }}>
          <Image
            src="/images/logo.png"
            alt="FasDavTek"
            width={140}
            height={42}
            style={{ objectFit: "contain", height: "36px", width: "auto" }}
          />
        </Link>

        {/* 404 number */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            fontFamily: "'Sora', system-ui, sans-serif",
            fontSize: "clamp(6rem, 18vw, 10rem)",
            fontWeight: 800,
            lineHeight: 1,
            background: "linear-gradient(135deg, rgba(244,107,0,0.3), rgba(109,197,74,0.2))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            letterSpacing: "-0.05em",
            marginBottom: "0.5rem",
            userSelect: "none",
          }}
        >
          404
        </motion.div>

        {/* Divider */}
        <div style={{
          width: "60px",
          height: "2px",
          background: "linear-gradient(90deg, #F46B00, #6DC54A)",
          margin: "0 auto 2rem",
          borderRadius: "2px",
        }} />

        <h1 style={{
          fontFamily: "'Sora', system-ui, sans-serif",
          fontWeight: 700,
          fontSize: "clamp(1.375rem, 3vw, 1.75rem)",
          color: "#FFFFFF",
          letterSpacing: "-0.02em",
          marginBottom: "1rem",
        }}>
          Page not found
        </h1>

        <p style={{
          color: "#8BA5A5",
          fontSize: "1rem",
          lineHeight: 1.75,
          marginBottom: "2.5rem",
          maxWidth: "400px",
          margin: "0 auto 2.5rem",
        }}>
          The page you are looking for does not exist or has been moved.
          Let us take you somewhere useful.
        </p>

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" style={{
            display: "inline-flex", alignItems: "center",
            background: "#F46B00",
            color: "#FFFFFF",
            fontWeight: 600,
            fontSize: "0.9375rem",
            padding: "0.875rem 1.75rem",
            borderRadius: "999px",
            textDecoration: "none",
            transition: "all 0.2s",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#FF7A1A"; e.currentTarget.style.boxShadow = "0 0 30px rgba(244,107,0,0.35)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#F46B00"; e.currentTarget.style.boxShadow = "none"; }}
          >
            Go to Homepage
          </Link>
          <Link href="/blog" style={{
            display: "inline-flex", alignItems: "center",
            background: "transparent",
            color: "#B0BEC5",
            fontWeight: 500,
            fontSize: "0.9375rem",
            padding: "0.875rem 1.75rem",
            borderRadius: "999px",
            textDecoration: "none",
            border: "1px solid rgba(255,255,255,0.12)",
            transition: "all 0.2s",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#F46B00"; e.currentTarget.style.color = "#F46B00"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "#B0BEC5"; }}
          >
            Read our blog
          </Link>
        </div>

        {/* Contact hint */}
        <p style={{ marginTop: "3rem", color: "#546E7A", fontSize: "0.875rem" }}>
          Looking for something specific?{" "}
          <a href="mailto:info@fasdavtek.com" style={{ color: "#F46B00", textDecoration: "none" }}>
            Drop us a message
          </a>
        </p>
      </motion.div>
    </div>
  );
}
