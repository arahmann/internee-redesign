/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',     // ← This line enables dark mode using the "dark" class
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}