/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      colors: {
        brand: {
          50: '#f4f7f6',
          100: '#e3ebe8',
          500: '#648b7d',
          700: '#436055',
          900: '#2d4039',
        },
        accent: {
          500: '#d4af37', // Gold
          600: '#b59326',
        }
      }
    },
  },
  plugins: [],
}