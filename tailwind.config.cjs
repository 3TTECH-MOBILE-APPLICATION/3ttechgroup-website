/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17171A",
        muted: "#5E6068",
        brand: {
          50: "#FFF0FC",
          100: "#F8D7F3",
          500: "#C026D3",
          600: "#A21CAF",
          700: "#86198A",
        },
        warm: "#F8F9FA",
        line: "#D8DCE1",
      },
      maxWidth: {
        content: "80rem",
      },
      fontFamily: {
        sans: ["Inter", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
