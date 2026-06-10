/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#111827', 
          gold: '#d4af37', 
          goldHover: '#b5952f',
        }
      },
      fontFamily: {
        title: ['Futura', 'sans-serif'],
        body: ['AvantGarde', 'sans-serif'],
      }
    },
  },
  plugins: [],
}