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
        navy: {
          900: "#0d0f1a",
          800: "#111320",
          700: "#161928",
          600: "#1e2135",
        },
        pixel: {
          purple: "#7c3aed",
          violet: "#a855f7",
          lavender: "#c4b5fd",
          pink: "#e879f9",
        },
      },
      fontFamily: {
        pixel: ["'Press Start 2P'", "cursive"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        pixel: "4px 4px 0px #7c3aed",
        "pixel-sm": "2px 2px 0px #7c3aed",
        glass: "0 8px 32px rgba(124, 58, 237, 0.15)",
      },
      animation: {
        "pixel-blink": "blink 1s step-end infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
