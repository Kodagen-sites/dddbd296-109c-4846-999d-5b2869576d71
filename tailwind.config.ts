import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg-primary)",
        surface: "var(--bg-secondary)",
        surface2: "var(--bg-tertiary)",
        ink: "var(--text-primary)",
        muted: "var(--text-muted)",
        hairline: "var(--hairline)",
        accent: "var(--accent)",
        primary: "var(--accent)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      letterSpacing: {
        widest2: "0.4em",
      },
    },
  },
  plugins: [],
};

export default config;
