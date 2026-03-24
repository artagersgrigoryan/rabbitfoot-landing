import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        emerald: "#00FF85",
        gold: "#D4AF37",
        obsidian: "#09090b",
      },
      animation: {
        "mechanical-up": "mechanical-up 1s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "pulse-border": "pulse-border 3s infinite",
        "node-scroll": "node-scroll 45s linear infinite",
        "fadeIn": "fadeIn 1s ease forwards",
      },
      keyframes: {
        "mechanical-up": {
          "to": { transform: "translateY(0)" },
        },
        "pulse-border": {
          "0%": { boxShadow: "0 0 0 0 rgba(0, 255, 133, 0.4)" },
          "70%": { boxShadow: "0 0 0 20px rgba(0, 255, 133, 0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(0, 255, 133, 0)" },
        },
        "node-scroll": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeIn: {
          "to": { opacity: "1", transform: "translateY(0)" },
        }
      },
    },
  },
  plugins: [],
};
export default config;
