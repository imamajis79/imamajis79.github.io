import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./styles/**/*.css"
  ],
  theme: {
    extend: {
      colors: {
        industrial: {
          black: "#0A0A0A"
        },
        graphite: "#1A1A1A",
        steel: "#111827",
        ash: "#B8B8B8",
        gold: "#D4AF37",
        "soft-gold": "#C9A227",
        champagne: "#F4E7B0",
        "muted-text": "#B8B8B8"
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Montserrat", "Arial", "sans-serif"],
        body: ["var(--font-body)", "Inter", "Arial", "sans-serif"]
      },
      boxShadow: {
        premium: "0 24px 80px rgba(0,0,0,0.30)",
        gold: "0 16px 46px rgba(212,175,55,0.20)"
      },
      backgroundImage: {
        "industrial-gradient":
          "linear-gradient(135deg, #0A0A0A 0%, #111827 42%, #1A1A1A 76%, #0A0A0A 100%)",
        "gold-gradient": "linear-gradient(135deg, #D4AF37 0%, #C9A227 52%, #F4E7B0 100%)"
      }
    }
  },
  plugins: []
};

export default config;
