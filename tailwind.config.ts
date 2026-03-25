import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#080C11",
        surface: "#0F1822",
        surface2: "#162030",
        accent: "#5DB8D4",
        accent2: "#3A7A94",
        gold: "#C8A96E",
        silver: "#EAECEE",
        muted: "#6A7A8A",
        fog: "#1E3448",
      },
      fontFamily: {
        cinzel: ["var(--font-cinzel)", "serif"],
        garamond: ["var(--font-garamond)", "serif"],
        jost: ["var(--font-jost)", "sans-serif"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "fog-drift": "fogDrift 20s linear infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        "fade-in": "fadeIn 1.5s ease forwards",
        "slide-up": "slideUp 1s ease forwards",
        "text-flicker": "textFlicker 8s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%": { transform: "translateY(-12px) rotate(-0.5deg)" },
          "66%": { transform: "translateY(-6px) rotate(0.5deg)" },
        },
        fogDrift: {
          "0%": { transform: "translateX(-10%)" },
          "100%": { transform: "translateX(10%)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(93,184,212,0.15), 0 0 60px rgba(93,184,212,0.05)" },
          "50%": { boxShadow: "0 0 40px rgba(93,184,212,0.35), 0 0 100px rgba(93,184,212,0.1)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        textFlicker: {
          "0%, 95%, 100%": { opacity: "1" },
          "96%": { opacity: "0.8" },
          "97%": { opacity: "1" },
          "98%": { opacity: "0.85" },
        },
      },
      backgroundImage: {
        "radial-fog": "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(22,44,70,0.6) 0%, transparent 70%)",
      },
    },
  },
  plugins: [],
};

export default config;
