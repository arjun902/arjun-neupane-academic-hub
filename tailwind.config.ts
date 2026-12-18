import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#243959",
        muted: "#455b78",
        navy: "#0a214b",
        cobalt: "#1555e8",
        teal: "#00716e",
        "teal-deep": "#005855",
        gold: "#ffad14",
        line: "#d6e4f4",
        paper: "#eff7ff",
      },
      fontFamily: {
        serif: ["Georgia", "Times New Roman", "serif"],
        sans: ["Inter", "Segoe UI", "Arial", "sans-serif"],
      },
      boxShadow: {
        premium: "0 18px 45px rgba(18, 38, 63, 0.12)",
        soft: "0 8px 24px rgba(18, 38, 63, 0.08)",
      },
      maxWidth: {
        site: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
