"use client";

import Link from "next/link";

export default function Footer() {
  const PX = "clamp(2rem, 8vw, 7rem)";

  return (
    <footer style={{
      position: "relative",
      background: "#080C11",
      borderTop: "1px solid rgba(255,255,255,0.05)",
      paddingLeft: PX, paddingRight: PX,
      paddingTop: "5rem", paddingBottom: "4rem",
      overflow: "hidden",
    }}>
      {/* Top accent line */}
      <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "60%", height: "1px", background: "linear-gradient(to right, transparent, rgba(93,184,212,0.3), transparent)" }} />

      {/* Grid */}
      <div style={{
        maxWidth: "72rem", margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "3rem",
      }}>
        {/* Brand */}
        <div>
          <p style={{ fontFamily: "'Cinzel',serif", fontSize: "9px", letterSpacing: "0.4em", color: "#5DB8D4", textTransform: "uppercase", marginBottom: "0.4rem" }}>James Pithouse</p>
          <h3 style={{ fontFamily: "'Cinzel',serif", fontSize: "1rem", letterSpacing: "0.15em", color: "#EAECEE", textTransform: "uppercase", marginBottom: "1rem" }}>The Mirror Girl</h3>
          <p style={{ fontFamily: "'EB Garamond',serif", fontStyle: "italic", fontSize: "0.9rem", color: "#6A7A8A", lineHeight: 1.7 }}>
            "Some reflections should never be seen."
          </p>
        </div>

        {/* Nav */}
        <div>
          <p style={{ fontFamily: "'Jost',sans-serif", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#6A7A8A", marginBottom: "1.25rem" }}>Navigate</p>
          {[
            { href: "/",        label: "Home"     },
            { href: "/book",    label: "The Book" },
            { href: "/about",   label: "Author"   },
            { href: "/contact", label: "Contact"  },
          ].map(l => (
            <Link key={l.href} href={l.href} style={{
              display: "block", marginBottom: "0.65rem",
              fontFamily: "'Jost',sans-serif", fontSize: "0.875rem",
              color: "#6A7A8A", textDecoration: "none", letterSpacing: "0.08em",
              transition: "color 0.3s",
            }}>{l.label}</Link>
          ))}
        </div>

        {/* Buy */}
        <div>
          <p style={{ fontFamily: "'Jost',sans-serif", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#6A7A8A", marginBottom: "1.25rem" }}>Get the Book</p>
          <Link href="https://amazon.com" target="_blank" rel="noopener noreferrer" style={{
            display: "inline-block",
            fontFamily: "'Jost',sans-serif", fontSize: "10px",
            letterSpacing: "0.25em", textTransform: "uppercase",
            textDecoration: "none",
            color: "#080C11", background: "#5DB8D4",
            paddingTop: "0.65rem", paddingBottom: "0.65rem",
            paddingLeft: "1.5rem", paddingRight: "1.5rem",
            marginBottom: "1rem",
            transition: "box-shadow 0.3s",
          }}>
            Buy on Amazon
          </Link>
          <p style={{ fontFamily: "'Jost',sans-serif", fontSize: "12px", color: "#6A7A8A", lineHeight: 1.6 }}>
            Available in paperback and digital formats.
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        maxWidth: "72rem", margin: "3.5rem auto 0",
        paddingTop: "2rem",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem",
      }}>
        <p style={{ fontFamily: "'Jost',sans-serif", fontSize: "11px", color: "#6A7A8A", letterSpacing: "0.08em" }}>
          © {new Date().getFullYear()} James Pithouse. All rights reserved.
        </p>
        <p style={{ fontFamily: "'EB Garamond',serif", fontStyle: "italic", fontSize: "12px", color: "rgba(106,122,138,0.5)" }}>
          Crafted in shadow — designed with purpose.
        </p>
      </div>
    </footer>
  );
}