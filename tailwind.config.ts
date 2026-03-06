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
        bg: "#08080c",
        bg2: "#0f0f16",
        surface: "#12121a",
        gold: "#f5a623",
        "gold-dim": "rgba(245,166,35,0.6)",
        cream: "#f0ede8",
        muted: "#7a7570",
        code: "#3ae8b0",
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "serif"],
        mono: ["var(--font-mono)", "monospace"],
        crimson: ["var(--font-crimson)", "serif"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
        "gradient-x": "gradient-x 8s ease infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        blink: {
          "50%": { opacity: "0" },
        },
        "gradient-x": {
          "0%,100%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
