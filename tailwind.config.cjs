/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        brand: {
          50: "rgb(var(--color-brand-50) / <alpha-value>)",
          100: "rgb(var(--color-brand-100) / <alpha-value>)",
          500: "rgb(var(--color-brand-500) / <alpha-value>)",
          600: "rgb(var(--color-brand-600) / <alpha-value>)",
          700: "rgb(var(--color-brand-700) / <alpha-value>)",
        },
        warm: "rgb(var(--color-warm) / <alpha-value>)",
        line: "rgb(var(--color-line) / <alpha-value>)",
      },
      maxWidth: {
        content: "var(--content-max)",
      },
      fontFamily: {
        sans: "var(--font-sans)",
      },
      spacing: {
        "page-x": "var(--spacing-page-x)",
        "page-x-lg": "var(--spacing-page-x-lg)",
        "section-y": "var(--spacing-section-y)",
        "section-y-lg": "var(--spacing-section-y-lg)",
      },
      borderRadius: {
        control: "var(--radius-control)",
        card: "var(--radius-card)",
      },
      borderWidth: {
        hairline: "var(--border-width)",
      },
      outlineWidth: {
        focus: "var(--focus-ring-width)",
      },
      outlineOffset: {
        focus: "var(--focus-ring-offset)",
      },
    },
  },
  plugins: [],
};
