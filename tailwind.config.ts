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
        ink: "#283950",
        muted: "#506078",
        navy: "#102340",
        teal: "#2057ce",
        "teal-deep": "#2057ce",
        gold: "#B08D57",
        line: "#dfe6f0",
        paper: "#f6f9fd",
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
