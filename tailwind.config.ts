import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        foreground: "#ededed",
        neonGreen: "#39ff14",
        neonRed: "#ff3131",
        cardGray: "#1a1a1a",
      },
      boxShadow: {
        neon: "0 0 10px rgba(57, 255, 20, 0.5)",
        neonError: "0 0 10px rgba(255, 49, 49, 0.5)",
      }
    },
  },
  plugins: [],
};
export default config;
