/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17171A",
        muted: "#5E6068",
        brand: {
          50: "#F4F1FF",
          100: "#E8E1FF",
          500: "#6C3ED0",
          600: "#5932B3",
          700: "#46278E",
        },
        warm: "#F7F5F0",
        line: "#DDDAD3",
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
