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
          orange: '#FF4F22',
          dark: '#111113',
          card: '#1D1D1F',
          border: '#1F1F21',
          muted: 'rgba(255, 255, 255, 0.4)',
        }
      },
      fontFamily: {
        oswald: ['Oswald', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        script: ['Caveat', 'cursive'],
      }
    },
  },
  plugins: [],
}
