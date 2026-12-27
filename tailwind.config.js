/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./app/e-commerce/templates/**/*.html",
    "./app/e-commerce/static/js/**/*.js",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Vazirmatn",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Tahoma",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
}
