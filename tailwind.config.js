/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#070709",
        "amoled-black": "#030305",
        "card-bg": "#111116",
        "card-border": "rgba(255, 255, 255, 0.08)",
        chartreuse: {
          DEFAULT: "#DFFF00",
          glow: "#DFFF00",
          dim: "#a8c200",
          muted: "rgba(223, 255, 0, 0.12)",
        },
        cyber: {
          cyan: "#00F0FF",
          glow: "#00F0FF",
          dim: "#00b8c4",
          muted: "rgba(0, 240, 255, 0.12)",
        },
      },
      fontFamily: {
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          '"Liberation Mono"',
          '"Courier New"',
          "monospace",
        ],
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "Oxygen",
          "Ubuntu",
          "Cantarell",
          '"Fira Sans"',
          '"Droid Sans"',
          '"Helvetica Neue"',
          "sans-serif",
        ],
      },
      boxShadow: {
        "glow-chartreuse": "0 0 25px rgba(223, 255, 0, 0.35)",
        "glow-cyan": "0 0 25px rgba(0, 240, 255, 0.35)",
        "glow-subtle": "0 0 15px rgba(255, 255, 255, 0.05)",
        "matrix-card": "0 8px 32px 0 rgba(0, 0, 0, 0.6)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "scanline": "scanline 8s linear infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(1000%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};
