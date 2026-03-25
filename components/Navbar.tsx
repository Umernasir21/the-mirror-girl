"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/",        label: "Home"     },
  { href: "/book",    label: "The Book" },
  { href: "/about",   label: "Author"   },
  { href: "/contact", label: "Contact"  },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [isMobile,  setIsMobile]  = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          paddingLeft:   "clamp(1.25rem, 5vw, 5rem)",
          paddingRight:  "clamp(1.25rem, 5vw, 5rem)",
          paddingTop:    scrolled ? "0.85rem" : "1.4rem",
          paddingBottom: scrolled ? "0.85rem" : "1.4rem",
          background:    scrolled || menuOpen ? "rgba(8,12,17,0.96)" : "transparent",
          backdropFilter: scrolled || menuOpen ? "blur(20px)" : "none",
          borderBottom:  scrolled && !menuOpen ? "1px solid rgba(93,184,212,0.08)" : "none",
          transition: "all 0.5s ease",
        }}
      >
        {/* ── Logo ── */}
        <Link href="/" style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: "2px", zIndex: 60 }}>
          <span style={{ fontFamily: "'Cinzel',serif", fontSize: "9px", letterSpacing: "0.35em", color: "#5DB8D4", textTransform: "uppercase" }}>
            James Pithouse
          </span>
          <span style={{ fontFamily: "'Cinzel',serif", fontSize: "11px", letterSpacing: "0.2em", color: "rgba(234,236,238,0.85)", textTransform: "uppercase" }}>
            The Mirror Girl
          </span>
        </Link>

        {/* ── Desktop links ── */}
        {!isMobile && (
          <ul style={{ display: "flex", alignItems: "center", gap: "2.5rem", listStyle: "none", margin: 0, padding: 0 }}>
            {links.map(link => (
              <li key={link.href}>
                <Link href={link.href} style={{
                  fontFamily: "'Jost',sans-serif", fontSize: "11px",
                  letterSpacing: "0.22em", textTransform: "uppercase",
                  textDecoration: "none",
                  color: pathname === link.href ? "#5DB8D4" : "#6A7A8A",
                  transition: "color 0.3s",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: "3px",
                }}>
                  {link.label}
                  {pathname === link.href && (
                    <motion.div
                      layoutId="nav-underline"
                      style={{ height: "1px", width: "100%", background: "#5DB8D4" }}
                      transition={{ duration: 0.4 }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}

        {/* ── Desktop Buy Now ── */}
        {!isMobile && (
          <Link href="https://amazon.com" target="_blank" rel="noopener noreferrer" style={{
            fontFamily: "'Jost',sans-serif", fontSize: "10px", letterSpacing: "0.25em",
            textTransform: "uppercase", textDecoration: "none",
            color: "#080C11", background: "#5DB8D4",
            paddingTop: "0.55rem", paddingBottom: "0.55rem",
            paddingLeft: "1.4rem", paddingRight: "1.4rem",
            display: "inline-block", transition: "box-shadow 0.3s",
          }}>
            Buy Now
          </Link>
        )}

        {/* ── Mobile hamburger ── */}
        {isMobile && (
          <button
            onClick={() => setMenuOpen(p => !p)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            style={{
              background: "none", border: "none", cursor: "none",
              color: menuOpen ? "#5DB8D4" : "#EAECEE",
              display: "flex", alignItems: "center", justifyContent: "center",
              padding: "0.25rem", zIndex: 60,
              transition: "color 0.3s",
            }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        )}
      </motion.nav>

      {/* ── Mobile full-screen menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{
              position: "fixed", inset: 0, zIndex: 40,
              background: "rgba(8,12,17,0.98)",
              backdropFilter: "blur(24px)",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              gap: "0.5rem",
            }}
          >
            {/* Accent lines */}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(to right,transparent,rgba(93,184,212,0.3),transparent)" }} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(to right,transparent,rgba(93,184,212,0.1),transparent)" }} />

            {links.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" }}
                style={{ width: "100%", textAlign: "center" }}
              >
                <Link
                  href={link.href}
                  style={{
                    display: "block",
                    fontFamily: "'Cinzel',serif",
                    fontSize: "clamp(1.6rem, 6vw, 2.4rem)",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    color: pathname === link.href ? "#5DB8D4" : "#EAECEE",
                    paddingTop: "1rem", paddingBottom: "1rem",
                    transition: "color 0.3s",
                  }}
                >
                  {link.label}
                </Link>
                {i < links.length - 1 && (
                  <div style={{ width: "1px", height: "1.5rem", background: "rgba(93,184,212,0.15)", margin: "0 auto" }} />
                )}
              </motion.div>
            ))}

            {/* Buy button inside mobile menu */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: links.length * 0.08 + 0.1, duration: 0.5 }}
              style={{ marginTop: "2rem" }}
            >
              <Link
                href="https://amazon.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer"
                style={{
                  position: "relative", overflow: "hidden",
                  display: "inline-block",
                  fontFamily: "'Jost',sans-serif",
                  fontSize: "11px", letterSpacing: "0.3em",
                  textTransform: "uppercase", textDecoration: "none",
                  color: "#080C11", background: "#5DB8D4",
                  paddingTop: "1rem", paddingBottom: "1rem",
                  paddingLeft: "3rem", paddingRight: "3rem",
                }}
              >
                Buy the Book
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}