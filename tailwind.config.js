/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        carbon: "#0b0b0d",
        panel: "#111113",
        muted: "#a1a1aa",
        violet: "#8b5cf6",
        frost: "rgba(255, 255, 255, 0.08)",
      },
      fontFamily: {
        sans: [
          "Geist",
          "Inter",
          "Satoshi",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        glow: "0 24px 90px rgba(139, 92, 246, 0.16)",
        line: "inset 0 1px 0 rgba(255,255,255,0.08)",
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(circle at 50% 0%, rgba(139,92,246,0.16), transparent 34rem)",
      },
    },
  },
  plugins: [],
};
