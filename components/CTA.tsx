"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface CTAProps {
  href: string;
  label: string;
  external?: boolean;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export default function CTA({ href, label, external = false, variant = "primary", size = "md" }: CTAProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const py = { sm: "0.55rem", md: "0.85rem", lg: "1.05rem" }[size];
  const px = { sm: "1.4rem",  md: "2.2rem",  lg: "2.8rem"  }[size];
  const fs = { sm: "10px",    md: "11px",     lg: "12px"    }[size];

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? { color: "#080C11", background: "#5DB8D4", border: "1px solid #5DB8D4" }
      : variant === "outline"
      ? { color: "#5DB8D4", background: "transparent", border: "1px solid rgba(93,184,212,0.45)" }
      : { color: "#6A7A8A", background: "transparent", border: "1px solid rgba(106,122,138,0.28)" };

  const linkProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      style={{ display: "inline-block" }}
    >
      <Link
        href={href}
        {...linkProps}
        className={variant === "primary" ? "btn-shimmer" : ""}
        style={{
          position: "relative", overflow: "hidden",
          display: "inline-block",
          fontFamily: "'Jost',sans-serif",
          fontSize: fs,
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          textDecoration: "none",
          paddingTop: py, paddingBottom: py,
          paddingLeft: px, paddingRight: px,
          transition: "box-shadow 0.4s, border-color 0.4s",
          ...variantStyle,
        }}
      >
        {label}
      </Link>
    </motion.div>
  );
}