/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#e0f7f4',
          500: '#0d9488',
          600: '#0f766e',
          700: '#115e59',
        }
      }
    },
  },
  plugins: [],
}