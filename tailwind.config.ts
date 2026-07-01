import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
    "./config/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#12233d",
        muted: "#536273",
        paper: "#f7f8f6",
        line: "#dfe5e8",
        teal: "#0f766e",
        blue: "#245f86",
        charcoal: "#26313d"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-mono)", "IBM Plex Mono", "ui-monospace", "SFMono-Regular"]
      },
      boxShadow: {
        soft: "0 18px 60px rgba(18, 35, 61, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
