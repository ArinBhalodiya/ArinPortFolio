/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",  // ← Add this! Very important
  ],
  theme: {
    extend: {
      fontFamily: {
        antonio: ['Antonio', 'sans-serif'],  // ← Fix this
        condensed: ['Anton', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      perspective: { 1200: "1200px" },
    },
  },
  plugins: [
    require('tailwind-scrollbar-hide')
  ],
}