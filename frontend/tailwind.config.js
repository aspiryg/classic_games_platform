/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        tetris: {
          cyan: "#00f0f0",
          blue: "#0000f0",
          orange: "#f0a000",
          yellow: "#f0f000",
          green: "#00f000",
          purple: "#a000f0",
          red: "#f00000",
          gray: "#808080",
        },
      },
      animation: {
        "pulse-fast": "pulse 0.5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "line-clear": "flash 0.5s ease-in-out",
        drop: "drop 0.2s ease-out",
      },
      keyframes: {
        flash: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        drop: {
          "0%": { transform: "translateY(-2px)" },
          "100%": { transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
