/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#c9a227',
          dark: '#a8861c',
          light: '#f0d878',
        },
        ink: {
          DEFAULT: '#141414',
          soft: '#3d3d3d',
          faint: '#8a8a8a',
        },
        cream: '#faf7f0',
      },
      fontFamily: {
        display: ['Cairo', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'Cairo', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
