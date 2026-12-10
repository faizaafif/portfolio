import type { Config } from "tailwindcss";

// Design tokens: DESKTOP_OS_MASTER_PROMPT.md §3
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#1B1B2F", soft: "#3A3850", muted: "#5A5872" },
        "window-bg": "#F8F7FB",
        paper: "#FFFFFF",
        purple: { DEFAULT: "#5236B8", soft: "#ECE6F8" },
        lavender: "#B9A8F0",
        folder: { DEFAULT: "#F2B627", light: "#FFCE4A" },
        taskbar: { DEFAULT: "#1F2430", active: "#343B4D", text: "#ECEAF4" },
        recruiter: { DEFAULT: "#F2D46B", light: "#FFF4B8" },
        terminal: { bg: "#15131F", green: "#9FE08A" },
      },
      fontFamily: {
        pixel: ["var(--font-pixel)", "monospace"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        titlebar: "linear-gradient(90deg, #F8D9D2 0%, #E3CCF5 55%, #D2C2F6 100%)",
      },
      boxShadow: {
        window: "0 24px 50px rgba(20,20,40,.35)",
        "window-idle": "0 10px 24px rgba(20,20,40,.2)",
        hard: "3px 3px 0 #1B1B2F",
        "hard-lg": "5px 5px 0 #1B1B2F",
      },
      height: { taskbar: "52px" },
    },
  },
  plugins: [],
};

export default config;
