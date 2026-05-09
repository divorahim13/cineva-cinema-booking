import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#07080D",
        surface: "#11131A",
        elevated: "#181B24",
        border: "#2A2E3A",
        gold: "#E0B15C",
        goldSoft: "#FECC74",
        crimson: "#C3423F",
        text: "#F8FAFC",
        muted: "#A1A7B3",
        success: "#2ECC71",
        warning: "#F6C453",
        danger: "#EF4444"
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        premium: "0 24px 70px rgba(0, 0, 0, 0.45)",
        gold: "0 18px 48px rgba(224, 177, 92, 0.18)"
      },
      maxWidth: {
        content: "1200px"
      }
    }
  },
  plugins: []
};

export default config;
