import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#0A0D12",
        surface: "#12161F",
        surface2: "#161B26",
        line: "rgba(255,255,255,0.07)",
        ink: "#E7ECF3",
        muted: "#8A93A6",
        verify: "#3DDC97",
        ai: "#7C8CFF",
        warn: "#F0A83C",
        danger: "#F1667A",
      },
      fontFamily: {
        display: ["Segoe UI", "Avenir Next", "Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ["IBM Plex Mono", "SFMono-Regular", "Menlo", "monospace"],
      },
      boxShadow: {
        panel: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 20px 40px -20px rgba(0,0,0,0.6)",
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
export default config;
