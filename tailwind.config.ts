import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "green-neon": "#00e676",
        "green-bright": "#00c853",
        "teal-accent": "#1de9b6",
        "cyan-soft": "#00bcd4",
        "bg-deep": "#050a0e",
        "bg-card": "#0a1628",
        "bg-elevated": "#0d1f35",
        "border-glow": "rgba(0,230,118,0.3)",
      },
      fontFamily: {
        syne: ["var(--font-syne)", "sans-serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
      keyframes: {
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(0,230,118,0.3), 0 0 60px rgba(0,230,118,0.1)" },
          "50%": { boxShadow: "0 0 40px rgba(0,230,118,0.6), 0 0 100px rgba(0,230,118,0.2)" },
        },
        "flow-dash": {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "mesh-move": {
          "0%": { transform: "translate(0%, 0%) scale(1)" },
          "33%": { transform: "translate(3%, -3%) scale(1.05)" },
          "66%": { transform: "translate(-2%, 2%) scale(0.98)" },
          "100%": { transform: "translate(0%, 0%) scale(1)" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "water-flow": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        "digit-tick": {
          "0%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-2px)" },
          "100%": { transform: "translateY(0)" },
        },
        "scan-line": {
          "0%": { top: "0%" },
          "100%": { top: "100%" },
        },
      },
      animation: {
        "glow-pulse": "glow-pulse 2.5s ease-in-out infinite",
        "float": "float 4s ease-in-out infinite",
        "mesh-move": "mesh-move 15s ease-in-out infinite",
        "slide-up": "slide-up 0.5s ease-out forwards",
        "fade-in": "fade-in 0.4s ease-out forwards",
        "water-flow": "water-flow 2s linear infinite",
        "digit-tick": "digit-tick 1s ease-in-out infinite",
        "scan-line": "scan-line 3s linear infinite",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
