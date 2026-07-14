/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f3f6f3",
          100: "#e1e8e2",
          200: "#c7d2c8",
          300: "#a6b5a8",
          400: "#819483",
          500: "#607462",
          600: "#4e6653",
          700: "#425645",
          800: "#36463a",
          900: "#2b372e"
        },
        sand: "#f4efe6",
        ink: "#071114",
        accent: "#8b7458"
      },
      fontFamily: {
        heading: ["Sora", "sans-serif"],
        body: ["Manrope", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 56px rgba(15, 23, 42, 0.10)",
        glow: "0 0 0 1px rgba(15, 23, 42, 0.06), 0 18px 46px rgba(15, 23, 42, 0.10)"
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(148, 163, 184, 0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.12) 1px, transparent 1px)"
      }
    },
  },
  plugins: [],
};
