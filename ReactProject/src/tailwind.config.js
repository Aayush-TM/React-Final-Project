/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#1E3A5F',
          gold: '#C89B3C',
          burgundy: '#7B1E3A',
          cream: '#FAF9F6',
          charcoal: '#2D2D2D',
          border: '#E7E2D9',
        },
      },
    },
  },
  plugins: [],
}