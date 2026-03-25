"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "#080C11",
      }}
    >
      {/* Background gradients */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, background: "linear-gradient(180deg, #020408 0%, #080C11 35%, #0A1118 65%, #060A0F 100%)" }} />
      <div style={{ position: "absolute", inset: 0, zIndex: 0, background: "radial-gradient(ellipse 75% 55% at 50% 58%, rgba(22,44,70,0.55) 0%, transparent 70%)" }} />
      <div style={{ position: "absolute", inset: 0, zIndex: 0, background: "radial-gradient(ellipse 55% 22% at 50% 0%, rgba(93,184,212,0.05) 0%, transparent 100%)" }} />

      {/* Fog layers */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none" }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="fog-layer"
            style={{
              position: "absolute",
              width: "170%",
              height: "45%",
              top: `${28 + i * 18}%`,
              left: "-35%",
              background: `radial-gradient(ellipse 65% 85% at ${38 + i * 12}% 50%, rgba(93,184,212,0.038) 0%, transparent 70%)`,
              animationDelay: `${-i * 7}s`,
              animationDuration: `${20 + i * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Scanlines */}
      <div className="scanlines" style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }} />
      <div className="noise" style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }} />

      {/* Periodic vertical scan line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.1, 0] }}
        transition={{ duration: 3, delay: 2, repeat: Infinity, repeatDelay: 11 }}
        style={{
          position: "absolute", top: 0, bottom: 0, left: "50%",
          width: "1px",
          background: "linear-gradient(to bottom, transparent 0%, #5DB8D4 40%, transparent 100%)",
          zIndex: 2, pointerEvents: "none",
        }}
      />

      {/* Main content */}
      <div style={{
        position: "relative",
        zIndex: 10,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        padding: "8rem 1.5rem 5rem",
        width: "100%",
        maxWidth: "960px",
        margin: "0 auto",
      }}>

        {/* Author label */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.6em" }}
          animate={{ opacity: 1, letterSpacing: "0.35em" }}
          transition={{ duration: 1.8, delay: 0.2 }}
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "10px",
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "#5DB8D4",
            marginBottom: "2.5rem",
          }}
        >
          James Pithouse
        </motion.p>

        {/* THE MIRROR — solid white */}
        <div style={{ overflow: "hidden", marginBottom: "0.1rem" }}>
          <motion.h1
            initial={{ y: 130, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.3, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="glitch-text"
            style={{
              fontFamily: "'Cinzel', serif",
              fontWeight: 700,
              fontSize: "clamp(4rem, 13vw, 10rem)",
              lineHeight: 0.92,
              letterSpacing: "0.03em",
              textTransform: "uppercase",
              color: "#EAECEE",
              textShadow: "0 0 100px rgba(93,184,212,0.1)",
              margin: 0,
            }}
          >
            The Mirror
          </motion.h1>
        </div>

        {/* GIRL — outline */}
        <div style={{ overflow: "hidden", marginBottom: "2.5rem" }}>
          <motion.h1
            initial={{ y: 130, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.3, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Cinzel', serif",
              fontWeight: 700,
              fontSize: "clamp(4rem, 13vw, 10rem)",
              lineHeight: 0.92,
              letterSpacing: "0.03em",
              textTransform: "uppercase",
              color: "transparent",
              WebkitTextStroke: "1.5px rgba(93,184,212,0.6)",
              textShadow: "0 0 70px rgba(93,184,212,0.22)",
              margin: 0,
            }}
          >
            Girl
          </motion.h1>
        </div>

        {/* Floating book cover */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.88 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: "relative", marginBottom: "2.5rem" }}
        >
          {/* Glow halo */}
          <div style={{
            position: "absolute",
            top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            width: "130%", height: "130%",
            background: "radial-gradient(ellipse 70% 70% at 50% 50%, rgba(93,184,212,0.14) 0%, transparent 70%)",
            filter: "blur(24px)",
            pointerEvents: "none",
            zIndex: 0,
          }} />

          <div className="book-float" style={{ position: "relative", zIndex: 1 }}>
            <Image
              src="/images/book-cover.webp"
              alt="The Mirror Girl by James Pithouse"
              width={296}
              height={445}
              priority
              style={{
                display: "block",
                width: "clamp(150px, 20vw, 230px)",
                height: "auto",
                boxShadow: "0 50px 90px rgba(0,0,0,0.88), 0 0 0 1px rgba(93,184,212,0.13)",
                filter: "drop-shadow(0 0 28px rgba(93,184,212,0.17))",
              }}
            />
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.5 }}
          style={{
            fontFamily: "'EB Garamond', serif",
            fontStyle: "italic",
            fontSize: "clamp(1rem, 2.2vw, 1.35rem)",
            color: "#6A7A8A",
            letterSpacing: "0.03em",
            marginBottom: "0.5rem",
            maxWidth: "480px",
          }}
        >
          "Some reflections should never be seen."
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.8 }}
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "10px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(106,122,138,0.45)",
            marginBottom: "3.5rem",
          }}
        >
          A Psychological Thriller
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.1 }}
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "1rem",
          }}
        >
          <Link
            href="https://amazon.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer"
            style={{
              position: "relative", overflow: "hidden",
              fontFamily: "'Jost', sans-serif",
              fontSize: "11px", letterSpacing: "0.3em",
              textTransform: "uppercase", textDecoration: "none",
              color: "#080C11", background: "#5DB8D4",
              padding: "1rem 2.8rem", display: "inline-block",
              transition: "box-shadow 0.45s",
            }}
          >
            Buy the Book
          </Link>

          <Link
            href="/book"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "11px", letterSpacing: "0.3em",
              textTransform: "uppercase", textDecoration: "none",
              color: "#6A7A8A",
              border: "1px solid rgba(106,122,138,0.32)",
              padding: "1rem 2.8rem", display: "inline-block",
              transition: "all 0.4s",
            }}
          >
            Read the Mystery
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2, duration: 1 }}
        style={{
          position: "absolute", bottom: "2rem", left: "50%",
          transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem",
          zIndex: 10,
        }}
      >
        <span style={{
          fontFamily: "'Jost', sans-serif", fontSize: "9px",
          letterSpacing: "0.3em", textTransform: "uppercase",
          color: "rgba(106,122,138,0.4)",
        }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: "1px", height: "40px",
            background: "linear-gradient(to bottom, rgba(93,184,212,0.4), transparent)",
          }}
        />
      </motion.div>
    </section>
  );
}