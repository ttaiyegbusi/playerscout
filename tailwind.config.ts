import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Sampled from the screenshots
        bg: "#0A0A0A",
        surface: "#161616",
        "surface-2": "#1C1C1C",
        border: "#2A2A2A",
        "border-strong": "#3A3A3A",
        muted: "#8A8A8A",
        "muted-2": "#6B6B6B",
        // PlayScout green (the filled CTA / progress / selection ring)
        brand: {
          DEFAULT: "#0E7A5F",
          hover: "#0F8A6B",
          ring: "#1F9B7A",
          subtle: "#0E7A5F1A",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
      },
      borderRadius: {
        card: "12px",
      },
    },
  },
  plugins: [],
};

export default config;
