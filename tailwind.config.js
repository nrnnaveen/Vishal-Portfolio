/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        deep: "#0A0E14",
        panel: "#101827",
        panel2: "#141E2E",
        offwhite: "#F3F5F8",
        paper: "#FAFBFC",
        ink: "#0E1420",
        steel: "#7C8AA0",
        steellight: "#B8C2D1",
        line: "#233043",
        teal: {
          DEFAULT: "#22D3B8",
          dim: "#15806F",
          glow: "#5FEBD6",
        },
        amber: {
          DEFAULT: "#F5A524",
          dim: "#B97A17",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'IBM Plex Sans'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      backgroundImage: {
        blueprint:
          "linear-gradient(rgba(34,211,184,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,184,0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      boxShadow: {
        panel: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 20px 60px -20px rgba(0,0,0,0.6)",
        glow: "0 0 40px -8px rgba(34,211,184,0.35)",
      },
      keyframes: {
        dash: {
          to: { strokeDashoffset: "0" },
        },
        pulseGlow: {
          "0%,100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        drift: {
          "0%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(12px,-10px)" },
          "100%": { transform: "translate(0,0)" },
        },
      },
      animation: {
        dash: "dash 3s linear forwards",
        pulseGlow: "pulseGlow 2.4s ease-in-out infinite",
        drift: "drift 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
