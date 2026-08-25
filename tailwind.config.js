/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        dark: {
          bg: "#090d16",
          card: "#111726",
          border: "#1f293d",
          hover: "#1a2234",
          subtle: "#161e2e",
        },
        brand: {
          purple: "#7c3aed",
          "purple-hover": "#6d28d9",
          "purple-light": "rgba(124, 58, 237, 0.15)",
        },
        ink: "#1B1F2B",
        paper: "#FAFAF8",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

