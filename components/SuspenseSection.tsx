"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SuspenseSectionProps {
  eyebrow?: string;
  heading: string;
  body: string;
  align?: "left" | "center" | "right";
  quote?: string;
  quoteAuthor?: string;
  children?: React.ReactNode;
}

export default function SuspenseSection({
  eyebrow,
  heading,
  body,
  align = "center",
  quote,
  quoteAuthor,
  children,
}: SuspenseSectionProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const alignClass = {
    left: "items-start text-left",
    center: "items-center text-center",
    right: "items-end text-right",
  }[align];

  return (
    <div ref={ref} className={`flex flex-col ${alignClass} max-w-3xl ${align === "center" ? "mx-auto" : ""}`}>
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="font-jost text-[10px] tracking-[0.35em] uppercase text-accent mb-5"
        >
          {eyebrow}
        </motion.p>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 0.1 }}
        className="font-cinzel text-3xl md:text-5xl tracking-wide uppercase text-silver mb-6 leading-tight"
      >
        {heading}
      </motion.h2>

      {/* Divider line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.3 }}
        style={{ originX: align === "right" ? 1 : 0 }}
        className={`h-px bg-gradient-to-r from-accent/60 to-transparent w-24 mb-8 ${align === "center" ? "self-center" : ""}`}
      />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 0.4 }}
        className="font-garamond text-lg md:text-xl text-muted leading-relaxed mb-8"
      >
        {body}
      </motion.p>

      {quote && (
        <motion.blockquote
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
          className="border-l-2 border-accent/40 pl-6 mt-4"
        >
          <p className="font-garamond italic text-xl text-silver/70 leading-relaxed mb-2">
            "{quote}"
          </p>
          {quoteAuthor && (
            <p className="font-jost text-xs tracking-[0.2em] uppercase text-muted">
              — {quoteAuthor}
            </p>
          )}
        </motion.blockquote>
      )}

      {children && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-8 w-full"
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
